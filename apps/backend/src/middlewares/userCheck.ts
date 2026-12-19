import type { RequestHandler } from "express";
import { ConflictError, ValidationError } from "../errors/index.ts";
import { prisma } from "../libs/prisma.ts";
import RegexUtil from "../utils/regex.ts";

const userExistanceForRegisterCheck: RequestHandler = async (
  req,
  _res,
  next,
) => {
  if (!req.body?.email) {
    throw new ValidationError("please provide all the fields", ["email"]);
  }
  const email: string = req.body.email;
  if (!RegexUtil.isValid_Email(email)) {
    throw new ValidationError("please provide a valid email address", [
      "email",
    ]);
  }
  const userExist = await prisma.user.findFirst({
    where: {
      email,
    },
  });
  if (userExist) throw new ConflictError("users already exists");
  next();
};

export { userExistanceForRegisterCheck };
