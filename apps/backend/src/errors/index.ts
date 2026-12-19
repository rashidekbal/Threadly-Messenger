import AppError from "./AppError.ts";

class NotFoundError extends AppError {
  constructor(resource = "Resource") {
    super(`${resource} not found`, 404, "NOT_FOUND");
  }
}

class ValidationError extends AppError {
  override details: unknown[];

  constructor(message: string, details: unknown[] = []) {
    super(message, 400, "BAD_REQUEST");
    this.details = details;
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Authentication required") {
    super(message, 401, "UNAUTHORIZED");
  }
}

class ForbiddenError extends AppError {
  constructor(message = "Access denied") {
    super(message, 403, "FORBIDDEN");
  }
}

class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409, "CONFLICT");
  }
}

class RateLimitError extends AppError {
  override details: unknown[];

  constructor(message: string, details: unknown[] = []) {
    super(message, 429, "TOO_MANY_REQUEST");
    this.details = details;
  }
}

export {
  NotFoundError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  ConflictError,
  RateLimitError,
};
