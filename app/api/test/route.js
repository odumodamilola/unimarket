import { prisma } from "@/lib/prisma";
import { errorResponse } from "@/lib/error";

export async function GET() {
  try {
    const users = await prisma.user.findMany();
    return Response.json({ success: true, users });
  } catch (error) {
    return errorResponse(error);
  }
}
