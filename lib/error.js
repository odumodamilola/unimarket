// Centralized error handling utility for API routes

export class ApiError extends Error {
  constructor(message, status = 500, details = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function errorResponse(error) {
  // Standardize error response for API routes
  const status = error?.status || 500;
  const message = error?.message || "Internal Server Error";
  const details = error?.details || null;

  return Response.json(
    {
      success: false,
      error: {
        message,
        ...(details && { details }),
      },
    },
    { status },
  );
}

// Usage in API route:
// import { errorResponse, ApiError } from "@/lib/error";
// try { ... } catch (error) { return errorResponse(error); }
