import { prisma } from "@/lib/prisma";
import { errorResponse, ApiError } from "@/lib/error";

// GET /api/products - List all products
export async function GET(request) {
  try {
    const products = await prisma.product.findMany({
      include: {
        store: true,
        rating: true,
        orderItems: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return Response.json({ success: true, products });
  } catch (error) {
    return errorResponse(error);
  }
}

// POST /api/products - Create a new product
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      mrp,
      price,
      images,
      category,
      storeId,
      inStock = true,
    } = body;

    if (
      !name ||
      !description ||
      !mrp ||
      !price ||
      !images ||
      !category ||
      !storeId
    ) {
      throw new ApiError("Missing required fields", 400);
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        mrp,
        price,
        images,
        category,
        storeId,
        inStock,
      },
    });

    return Response.json({ success: true, product }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

// PATCH /api/products - Update a product (expects id in body)
export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      throw new ApiError("Product ID is required", 400);
    }

    const product = await prisma.product.update({
      where: { id },
      data: updateData,
    });

    return Response.json({ success: true, product });
  } catch (error) {
    return errorResponse(error);
  }
}

// DELETE /api/products - Delete a product (expects id in body)
export async function DELETE(request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      throw new ApiError("Product ID is required", 400);
    }

    await prisma.product.delete({
      where: { id },
    });

    return Response.json({ success: true, message: "Product deleted" });
  } catch (error) {
    return errorResponse(error);
  }
}
