import "dotenv/config";
import AppError from "../errors/AppError.js";
import { sendOtp as generateOtp } from "eazyotp";
import { APP_NAME } from "../common/commonKeys.js";
const apiKey = process.env.EAZYOTP_APIKEY;
class OtpService {
  static async sendOtp(email) {
    if (!apiKey)
      throw new AppError("unable to send otp", 500, "INTERNAL_SERVER_ERROR");
    return generateOtp(email, APP_NAME, apiKey);
  }
}

export default OtpService
