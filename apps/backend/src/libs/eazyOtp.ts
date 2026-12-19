import "dotenv/config";
import AppError from "../errors/AppError.ts";
import { sendOtp as generateOtp, verifyOtp } from "eazyotp";
import { APP_NAME } from "../common/commonKeys.ts";

const apiKey = process.env.EAZYOTP_APIKEY;

class OtpService {
  static async sendOtp(email: string): Promise<unknown> {
    if (!apiKey) {
      throw new AppError("unable to send otp", 500, "INTERNAL_SERVER_ERROR");
    }
    return generateOtp(email, APP_NAME, apiKey);
  }

  static validateOtp(email: string, otp: number): Promise<unknown> {
    if (!apiKey) {
      throw new AppError("unable to send otp", 500, "INTERNAL_SERVER_ERROR");
    }
    return verifyOtp(email, otp, apiKey);
  }
}

export default OtpService;
