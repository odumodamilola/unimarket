import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { errorResponse, ApiError } from "@/lib/error";
import bcrypt from "bcrypt";

// Example: Basic registration and login handlers (for future NextAuth.js integration)

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, password, image } = body;

    if (!name || !email || !password) {
      throw new ApiError("Missing required fields", 400);
    }

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({ where: { email } });
    if (existingUser) {
      throw new ApiError("User already exists", 409);
    }

    // Hash password before storing
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        id: crypto.randomUUID(),
        name,
        email,
        image: image || "",
        cart: {},
        password: hashedPassword,
        role: "CUSTOMER",
      },
    });

    return NextResponse.json({ success: true, user }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function GET(request) {
  try {
    // Example: Return all users (for testing, remove in production)
    const users = await prisma.user.findMany();
    return NextResponse.json({ success: true, users });
  } catch (error) {
    return errorResponse(error);
  }
}

// PATCH and DELETE can be added for updating/deleting user accounts in future phases
