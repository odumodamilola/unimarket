import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      password,
      storeName,
      storeDescription,
      storeCategory,
    } = body;

    // Basic validation
    if (
      !name ||
      !email ||
      !password ||
      !storeName ||
      !storeDescription ||
      !storeCategory
    ) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 },
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      return NextResponse.json(
        { error: "Email is already registered." },
        { status: 409 },
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user and store in a transaction
    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role: "VENDOR",
        },
      });

      const store = await tx.store.create({
        data: {
          userId: user.id,
          name: storeName,
          description: storeDescription,
          category: storeCategory,
          email: email,
          contact: "",
          logo: "",
          address: "",
          status: "pending",
          isActive: false,
          username: `${storeName.replace(/\s+/g, "").toLowerCase()}-${user.id.slice(-6)}`,
        },
      });

      return { user, store };
    });

    return NextResponse.json(
      {
        message: "Vendor registration successful.",
        user: {
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
          role: result.user.role,
        },
        store: {
          id: result.store.id,
          name: result.store.name,
          description: result.store.description,
          category: result.store.category,
          status: result.store.status,
          isActive: result.store.isActive,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Vendor registration error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 },
    );
  }
}

// Optionally, you can implement GET for testing or debugging
export async function GET() {
  return NextResponse.json(
    { message: "Vendor registration endpoint is live." },
    { status: 200 },
  );
}
