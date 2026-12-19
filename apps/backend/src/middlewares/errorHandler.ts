import type { ErrorRequestHandler } from "express";
import AppError from "../errors/AppError.ts";

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const isKnown = err instanceof AppError && err.isOperational;
  const statusCode = isKnown ? err.statusCode : 500;
  const details =
    err instanceof AppError ? err.details : undefined;

  res.status(statusCode).json({
    error: {
      code: isKnown ? err.code : "INTERNAL_ERROR",
      message: isKnown ? err.message : "Internal server error",
      ...(details !== undefined && { details }),
      ...(process.env.NODE_ENV === "development" &&
        err instanceof Error && { stack: err.stack }),
    },
  });
};

export default errorHandler;
