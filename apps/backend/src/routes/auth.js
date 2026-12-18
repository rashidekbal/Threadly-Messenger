import { Router } from "express";
import { registrationOTPController } from "../controller/auth.js";
import { userExistanceForRegisterCheck } from "../middlewares/userCheck.js";
import {OtpQuotaValidator} from "../middlewares/otpLimitWindow.js";

const router = Router();

router.route("/register/otp").post(userExistanceForRegisterCheck,OtpQuotaValidator,registrationOTPController)
// router.route("/register/validateOtp").post()
// router.route("/register/completeRegistration").post()


// router.route("/login/otp").post()
// router.route("/login").post()

export default router;