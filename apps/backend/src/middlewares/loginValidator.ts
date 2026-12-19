import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "../errors/index.ts";
import AuthService from "../services/authService.ts";
import type { jwtToken } from "../types/auth.ts";
import EnvHelper from "../utils/envHandler.ts";

const loginValidator = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const header = req.headers["authorization"];
  if (!header) throw new UnauthorizedError("please provide an authToken");
  const bearer = header.split(" ");
  if (bearer.length !== 2 || bearer[0] !== "Bearer" || !bearer[1]) {
    throw new UnauthorizedError("please provide a bearer token");
  }
  const authToken = bearer[1];
  let payload: jwtToken;
  try {
    payload = jwt.verify(authToken, EnvHelper.getJwtSecret()) as jwtToken;
  } catch {
    throw new UnauthorizedError("invalid or expired auth token");
  }
  if (
    payload.isRegistrationToken ||
    !payload.customerId ||
    !payload.sessionId
  ) {
    throw new UnauthorizedError("please provide a valid auth token");
  }
  const isValidSession = await AuthService.validateSession(
    payload.customerId,
    payload.sessionId,
  );
  if (!isValidSession) {
    throw new UnauthorizedError("session expired or invalidated");
  }
  req.auth = { customerId: payload.customerId };
  return next();
};

export default loginValidator;