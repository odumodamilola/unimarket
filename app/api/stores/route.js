import { prisma } from "@/lib/prisma";
import { errorResponse, ApiError } from "@/lib/error";

// GET /api/stores - List all stores
export async function GET(request) {
  try {
    const stores = await prisma.store.findMany({
      include: {
        Product: true,
        Order: true,
        user: true,
      },
    });
    return Response.json({ success: true, stores });
  } catch (error) {
    return errorResponse(error);
  }
}

// POST /api/stores - Create a new store
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      userId,
      name,
      username,
      description,
      address,
      logo,
      email,
      contact,
    } = body;

    if (
      !userId ||
      !name ||
      !username ||
      !description ||
      !address ||
      !logo ||
      !email ||
      !contact
    ) {
      throw new ApiError("Missing required fields", 400);
    }

    const store = await prisma.store.create({
      data: {
        userId,
        name,
        username,
        description,
        address,
        logo,
        email,
        contact,
      },
    });

    return Response.json({ success: true, store }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

// PATCH /api/stores - Update a store (by id)
export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      throw new ApiError("Store id is required", 400);
    }

    const store = await prisma.store.update({
      where: { id },
      data: updateData,
    });

    return Response.json({ success: true, store });
  } catch (error) {
    return errorResponse(error);
  }
}

// DELETE /api/stores - Delete a store (by id)
export async function DELETE(request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      throw new ApiError("Store id is required", 400);
    }

    await prisma.store.delete({
      where: { id },
    });

    return Response.json({ success: true, message: "Store deleted" });
  } catch (error) {
    return errorResponse(error);
  }
}
