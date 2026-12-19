import type { RequestHandler } from "express";
import { UnauthorizedError, ValidationError } from "../errors/index.ts";
import OtpService from "../libs/eazyOtp.ts";
import JwtLib from "../libs/jwt.ts";
import RedisHelper from "../redis/redisHelper.ts";
import AuthService from "../services/authService.ts";
import EnvHelper from "../utils/envHandler.ts";
import RegexUtil from "../utils/regex.ts";

export const registrationOTPController: RequestHandler = async (req, res) => {
  const email: string = req.body.email;
  await OtpService.sendOtp(email);
  await RedisHelper.incrementOtpSendCount(`otpSendCount:${email}`);
  await RedisHelper.updateOtpTimeStamp(`otpLastSendTime:${email}`);
  res.status(200).json({ message: "success" });
};

export const registrationOptValidatorController: RequestHandler = async (
  req,
  res,
) => {
  const otp = Number(req.body?.otp);
  if (!otp) throw new ValidationError("please provide a valid otp", ["otp"]);
  if (!RegexUtil.isValidOtp(otp)) {
    throw new ValidationError("please provide a valid otp");
  }
  const email: string = req.body.email;
  const isCorrectOtp = await OtpService.validateOtp(email, otp);
  if (!isCorrectOtp) throw new UnauthorizedError("incorrect otp");
  const data = {
    email: email,
    isAuthToken: true,
    isVerified: true,
  };
  const registrationToken = JwtLib.signJwt(
    data,
    EnvHelper.getJwtSecret(),
    "1h",
  );
  await AuthService.registerEmailUser(email);
  res.json({ message: "success", token: registrationToken });
};
