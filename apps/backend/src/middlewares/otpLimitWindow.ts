import type { RequestHandler } from "express";
import { RateLimitError } from "../errors/index.ts";
import RedisHelper from "../redis/redisHelper.ts";

const OtpQuotaValidator: RequestHandler = async (req, _res, next) => {
  const email: string = req.body.email;
  const currentSendCount = Number(
    await RedisHelper.getEntry(`otpSendCount:${email}`),
  );
  const lastSendTime = await RedisHelper.getEntry(`otpLastSendTime:${email}`);
  if (currentSendCount < 3 && getRemainingTime(lastSendTime, 60) > 0) {
    throw new RateLimitError(
      `please wait ${getRemainingTime(lastSendTime, 60)} before trying again`,
      [{ remainigTime: getRemainingTime(lastSendTime, 60) }],
    );
  }
  if (currentSendCount >= 3) {
    throw new RateLimitError("max otp send try again later ", [
      { remainigTime: getRemainingTime(lastSendTime, 5 * 60) },
    ]);
  }

  next();
};

function getRemainingTime(lastSendTime: string | null, timeLimit: number): number {
  const currentMs = Date.now();
  const diff = Math.floor((currentMs - Number(lastSendTime)) / 1000);
  if (diff >= timeLimit) return 0;
  return timeLimit - diff;
}

export { OtpQuotaValidator };
