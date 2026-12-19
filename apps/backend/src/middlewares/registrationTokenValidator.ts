import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "../errors/index.ts";
import type { jwtToken } from "../types/auth.ts";
import EnvHelper from "../utils/envHandler.ts";

const registrationTokenValidator = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const header = req.headers["authorization"];
  if (!header) throw new UnauthorizedError("please provide a authToken");
  const bearer = header.split(" ");
  if (bearer.length !== 2 || bearer[0] !== "Bearer" || !bearer[1]) {
    throw new UnauthorizedError("please provide a bearer token");
  }
  const registrationToken = bearer[1];
  let payload: jwtToken;
  try {
    payload = jwt.verify(
      registrationToken,
      EnvHelper.getJwtSecret(),
    ) as jwtToken;
  } catch {
    throw new UnauthorizedError("invalid or expired registration token");
  }
  if (!payload.isRegistrationToken) {
    throw new UnauthorizedError("please provide a valid registration token");
  }
  req.auth = { customerId: payload.customerId };
  return next();
};

export default registrationTokenValidator;