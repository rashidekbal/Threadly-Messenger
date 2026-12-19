import type { NextFunction, Request, Response } from "express";
import { ConflictError, ValidationError } from "../errors/index.ts";
import UserService from "../services/userService.ts";
import RegexUtil from "../utils/regex.ts";

export default async function useridAvailabilityCheck(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const userid: unknown = req.body?.userid;
  if (typeof userid !== "string" || !userid.trim()) {
    throw new ValidationError("please provide a userid", ["userid"]);
  }
  if (!RegexUtil.isValidUserId(userid)) {
    throw new ValidationError("please provide a valid userid", ["userid"]);
  }
  if (await UserService.isUserIdTaken(userid)) {
    throw new ConflictError("userid is already taken");
  }
  next();
}