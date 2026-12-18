import { RateLimitError } from "../errors/index.js";
import RedisHelper from "../redis/redisHelper.js";
const OtpQuotaValidator = async (req, res, next) => {
    console.log("i am in")
  const email = req.body.email;
  const currentSendCount = Number(
    await RedisHelper.getEntry(`otpSendCount:${email}`),
  );
  console.log(currentSendCount);
  const lastSendTime = (await RedisHelper.getEntry(`otpLastSendTime:${email}`));
  if (currentSendCount < 3 && getRemainingTime(lastSendTime, 60) > 0)
    throw new RateLimitError(
      `please wait ${getRemainingTime(lastSendTime, 60)} before trying again`,
      [{ remainigTime: getRemainingTime(lastSendTime, 60) }],
    );
  if (currentSendCount >= 3)
    throw new RateLimitError("max otp send try again later ", [
      { remainigTime: getRemainingTime(lastSendTime, 5 * 60) },
    ]);
    
    next();
};

function getRemainingTime(lastSendTime, timeLimit) {
  const currentMs = Date.now();
  const diff = Math.floor((currentMs - Number(lastSendTime)) / 1000);
  if (diff >= timeLimit) return 0;
  return timeLimit - diff;
}   
export{ OtpQuotaValidator}