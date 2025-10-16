import { prisma } from "@/lib/prisma";
import { errorResponse, ApiError } from "@/lib/error";

// GET /api/orders - List all orders
export async function GET(request) {
  try {
    const orders = await prisma.order.findMany({
      include: {
        orderItems: true,
        user: true,
        store: true,
        address: true,
      },
    });
    return Response.json({ success: true, orders });
  } catch (error) {
    return errorResponse(error);
  }
}

// POST /api/orders - Create a new order
export async function POST(request) {
  try {
    const body = await request.json();

    // Basic validation (expand as needed)
    if (
      !body.total ||
      !body.userId ||
      !body.storeId ||
      !body.addressId ||
      !body.paymentMethod ||
      !Array.isArray(body.orderItems)
    ) {
      throw new ApiError("Missing required fields", 400);
    }

    const order = await prisma.order.create({
      data: {
        total: body.total,
        userId: body.userId,
        storeId: body.storeId,
        addressId: body.addressId,
        paymentMethod: body.paymentMethod,
        isPaid: body.isPaid ?? false,
        isCouponUsed: body.isCouponUsed ?? false,
        coupon: body.coupon ?? {},
        orderItems: {
          create: body.orderItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        orderItems: true,
      },
    });

    return Response.json({ success: true, order }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

// PATCH /api/orders - Update an order (status, etc.)
export async function PATCH(request) {
  try {
    const body = await request.json();

    if (!body.id) {
      throw new ApiError("Order ID is required", 400);
    }

    const updatedOrder = await prisma.order.update({
      where: { id: body.id },
      data: {
        status: body.status,
        isPaid: body.isPaid,
        isCouponUsed: body.isCouponUsed,
        coupon: body.coupon,
      },
      include: {
        orderItems: true,
      },
    });

    return Response.json({ success: true, order: updatedOrder });
  } catch (error) {
    return errorResponse(error);
  }
}

// DELETE /api/orders - Delete an order
export async function DELETE(request) {
  try {
    const body = await request.json();

    if (!body.id) {
      throw new ApiError("Order ID is required", 400);
    }

    await prisma.order.delete({
      where: { id: body.id },
    });

    return Response.json({ success: true, message: "Order deleted" });
  } catch (error) {
    return errorResponse(error);
  }
}
