import { prisma } from "@/lib/prisma";
import { errorResponse, ApiError } from "@/lib/error";

// GET /api/users - List all users
export async function GET() {
  try {
    const users = await prisma.user.findMany();
    return Response.json({ success: true, users });
  } catch (error) {
    return errorResponse(error);
  }
}

// POST /api/users - Create a new user
export async function POST(request) {
  try {
    const data = await request.json();
    const { id, name, email, image } = data;

    if (!id || !name || !email || !image) {
      throw new ApiError("Missing required fields", 400);
    }

    const user = await prisma.user.create({
      data: { id, name, email, image },
    });

    return Response.json({ success: true, user }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

// PATCH /api/users - Update a user (expects id in body)
export async function PATCH(request) {
  try {
    const data = await request.json();
    const { id, ...updates } = data;

    if (!id) {
      throw new ApiError("User ID is required", 400);
    }

    const user = await prisma.user.update({
      where: { id },
      data: updates,
    });

    return Response.json({ success: true, user });
  } catch (error) {
    return errorResponse(error);
  }
}

// DELETE /api/users - Delete a user (expects id in body)
export async function DELETE(request) {
  try {
    const data = await request.json();
    const { id } = data;

    if (!id) {
      throw new ApiError("User ID is required", 400);
    }

    await prisma.user.delete({
      where: { id },
    });

    return Response.json({ success: true, message: "User deleted" });
  } catch (error) {
    return errorResponse(error);
  }
}
