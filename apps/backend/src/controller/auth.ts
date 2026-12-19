import type { Request, RequestHandler, Response } from "express";
import { v7 as uuidv7 } from "uuid";
import { RegistrationState } from "../../generated/prisma/enums.ts";
import {
  ConflictError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from "../errors/index.ts";
import AppError from "../errors/AppError.ts";
import OtpService from "../libs/eazyOtp.ts";
import JwtLib from "../libs/jwt.ts";
import RedisHelper from "../redis/redisHelper.ts";
import AuthService from "../services/authService.ts";
import uploadOnColudinaryviaLocalPath from "../services/cloudinary.ts";
import UserService from "../services/userService.ts";
import type { jwtToken, loginResponse } from "../types/auth.ts";
import type { successResponse } from "../types/response/GeneralSuccessResponse.ts";
import type {
  profileUpdateResponse,
  useridAvailabilityResponse,
} from "../types/response/userResponse.ts";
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
  const customerId = await AuthService.registerEmailUser(email);
  const data: jwtToken = {
    customerId: customerId,
    isRegistrationToken: true,
    isVerified: true,
  };
  const registrationToken = JwtLib.signJwt(
    data,
    EnvHelper.getJwtSecret(),
    "1h",
  );
  const registrationResponse: loginResponse = {
    customerId,
    token: registrationToken,
    registrationState: RegistrationState.PENDING,
    username: null,
    userid: null,
    profile: null,
  };

  res.status(200).json(registrationResponse);
};

export const updateProfilePicAsRegistrationStep = async (
  req: Request,
  res: Response,
) => {
  const customerId = req.auth?.customerId;
  if (!customerId) {
    throw new UnauthorizedError("please provide a valid registration token");
  }
  const filePath = req.file?.path;
  if (!filePath) {
    throw new ValidationError("please provide the profile picture", [
      "profile",
    ]);
  }
  const profileUrl = await uploadOnColudinaryviaLocalPath(filePath);
  if (!profileUrl) throw new AppError("unable to upload profile pic");
  await UserService.updateProfilepic(profileUrl, customerId);
  const response: profileUpdateResponse = {
    message: "success",
    url: profileUrl,
  };
  return res.status(200).json(response);
};

export const completeUserOnboarding = async (req: Request, res: Response) => {
  const customerId = req.auth?.customerId;
  if (!customerId) {
    throw new UnauthorizedError("please provide a valid registration token");
  }
  const username: string | undefined = req.body?.username;
  const userid: string | undefined = req.body?.userid;
  if (!username) {
    throw new ValidationError("please provide all the fields", ["username"]);
  }
  if (!userid) {
    throw new ValidationError("please provide all the fields", ["userid"]);
  }
  if (!RegexUtil.isValidUserId(userid)) {
    throw new ValidationError("please provide a valid userid", ["userid"]);
  }
  const sessionId = uuidv7();
  try {
    await UserService.completeOnboarding(
      customerId,
      userid,
      username,
      sessionId,
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new ConflictError("userid is already taken");
    }
    throw error;
  }
  await AuthService.cacheSession(customerId, sessionId);
  const profileUrl = await UserService.getProfile(customerId);
  const jwtPayload: jwtToken = {
    customerId,
    isRegistrationToken: false,
    isVerified: true,
    sessionId,
  };
  const token = JwtLib.signJwt(jwtPayload, EnvHelper.getJwtSecret(), null);
  const response: loginResponse = {
    customerId,
    profile: profileUrl,
    username,
    userid,
    token,
    registrationState: RegistrationState.COMPLETED,
  };
  res.status(200).json(response);
};

export const userIdAvailabilityCheck = async (_req: Request, res: Response) => {
  const response: useridAvailabilityResponse = {
    message: "userid is available",
    available: true,
  };
  res.status(200).json(response);
};

export const loginOTPController: RequestHandler = async (req, res) => {
  const email: string = req.body.email;
  await OtpService.sendOtp(email);
  await RedisHelper.incrementOtpSendCount(`otpSendCount:${email}`);
  await RedisHelper.updateOtpTimeStamp(`otpLastSendTime:${email}`);
  const response: successResponse = { message: "success" };
  res.status(200).json(response);
};

export const loginController: RequestHandler = async (req, res) => {
  const otp = Number(req.body?.otp);
  if (!otp || !RegexUtil.isValidOtp(otp)) {
    throw new ValidationError("please provide a valid otp", ["otp"]);
  }
  const email: string = req.body.email;
  const isCorrectOtp = await OtpService.validateOtp(email, otp);
  if (!isCorrectOtp) throw new UnauthorizedError("incorrect otp");

  const user = await AuthService.getLoginUserByEmail(email);
  if (!user) throw new NotFoundError("User");

  const registrationState =
    user.auths[0]?.registrationState ?? RegistrationState.PENDING;
  const isRegistrationToken =
    registrationState !== RegistrationState.COMPLETED;

  const sessionId = isRegistrationToken
    ? undefined
    : await AuthService.createSession(user.customerId);

  const jwtPayload: jwtToken = {
    customerId: user.customerId,
    isRegistrationToken,
    isVerified: true,
    ...(sessionId && { sessionId }),
  };
  const token = JwtLib.signJwt(
    jwtPayload,
    EnvHelper.getJwtSecret(),
    isRegistrationToken ? "1h" : null,
  );

  const response: loginResponse = {
    customerId: user.customerId,
    profile: user.profile,
    username: user.username,
    userid: user.userid,
    token,
    registrationState,
  };
  res.status(200).json(response);
};

export const logoutController = async (req: Request, res: Response) => {
  const customerId = req.auth?.customerId;
  if (!customerId) {
    throw new UnauthorizedError("please provide a valid auth token");
  }
  await AuthService.invalidateSession(customerId);
  const response: successResponse = { message: "logged out successfully" };
  res.status(200).json(response);
};
