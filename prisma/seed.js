import { prisma } from "../lib/prisma.js";
import bcrypt from "bcrypt";

async function main() {
  // Hash passwords for security
  const adminPassword = await bcrypt.hash("admin123", 10);
  const vendorPassword = await bcrypt.hash("vendor123", 10);

  // Create Admin User
  const admin = await prisma.user.create({
    data: {
      id: "admin-id-001",
      name: "Admin User",
      email: "admin@fuomarket.com",
      image: "",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Create Vendor User with Store
  const vendor = await prisma.user.create({
    data: {
      id: "vendor-id-001",
      name: "Vendor One",
      email: "vendor@fuomarket.com",
      image: "",
      password: vendorPassword,
      role: "VENDOR",
      store: {
        create: {
          name: "Vendor One Store",
          username: "vendoronestore",
          description: "A sample vendor store",
          address: "123 Vendor St, City, Country",
          logo: "",
          email: "vendor@fuomarket.com",
          contact: "+1234567890",
          isActive: true,
          status: "approved",
        },
      },
    },
    include: { store: true },
  });

  // Create Sample Product for Vendor Store
  await prisma.product.create({
    data: {
      name: "Sample Product",
      description: "A basic product for testing",
      mrp: 6000,
      price: 5000,
      images: [],
      category: "Electronics",
      storeId: vendor.store.id,
      inStock: true,
    },
  });

  // Create Sample Coupon
  await prisma.coupon.create({
    data: {
      code: "WELCOME10",
      description: "10% off for new users",
      discount: 10,
      forNewUser: true,
      forMember: false,
      isPublic: true,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    },
  });
}

main()
  .then(() => console.log("Seeding complete"))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
