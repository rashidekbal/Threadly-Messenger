import { UnauthorizedError } from "../errors/index.js";
import OtpService from "../libs/eazyOtp.js";
import RedisHelper from "../redis/redisHelper.js";

export const registrationOTPController = async (req, res) => {
    console.log("in controller")
  const email = req.body.email;
  await OtpService.sendOtp(email);
  await RedisHelper.incrementOtpSendCount(`otpSendCount:${email}`);
  await RedisHelper.updateOtpTimeStamp(`otpLastSendTime:${email}`);
  res.status(200).json({message:"success"});
};
