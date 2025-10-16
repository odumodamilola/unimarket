gocart\app\api\coupons\route.js
import { prisma } from "@/lib/prisma";
import { errorResponse, ApiError } from "@/lib/error";

// GET /api/coupons - List all coupons
export async function GET() {
  try {
    const coupons = await prisma.coupon.findMany();
    return Response.json({ success: true, coupons });
  } catch (error) {
    return errorResponse(error);
  }
}

// POST /api/coupons - Create a new coupon
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      code,
      description,
      discount,
      forNewUser,
      forMember = false,
      isPublic,
      expiresAt,
    } = body;

    if (
      !code ||
      !description ||
      typeof discount !== "number" ||
      typeof forNewUser !== "boolean" ||
      typeof isPublic !== "boolean" ||
      !expiresAt
    ) {
      throw new ApiError("Missing required fields", 400);
    }

    const coupon = await prisma.coupon.create({
      data: {
        code,
        description,
        discount,
        forNewUser,
        forMember,
        isPublic,
        expiresAt: new Date(expiresAt),
      },
    });

    return Response.json({ success: true, coupon }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

// PATCH /api/coupons - Update a coupon (expects code in body)
export async function PATCH(request) {
  try {
    const body = await request.json();
    const { code, ...updateData } = body;

    if (!code) {
      throw new ApiError("Coupon code is required", 400);
    }

    const coupon = await prisma.coupon.update({
      where: { code },
      data: updateData,
    });

    return Response.json({ success: true, coupon });
  } catch (error) {
    return errorResponse(error);
  }
}

// DELETE /api/coupons - Delete a coupon (expects code in body)
export async function DELETE(request) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code) {
      throw new ApiError("Coupon code is required", 400);
    }

    await prisma.coupon.delete({
      where: { code },
    });

    return Response.json({ success: true, message: "Coupon deleted" });
  } catch (error) {
    return errorResponse(error);
  }
}
