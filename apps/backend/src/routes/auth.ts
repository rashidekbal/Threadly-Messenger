import { Router } from "express";
import {
  registrationOTPController,
  registrationOptValidatorController,
} from "../controller/auth.ts";
import { userExistanceForRegisterCheck } from "../middlewares/userCheck.ts";
import { OtpQuotaValidator } from "../middlewares/otpLimitWindow.ts";

const router = Router();

router
  .route("/register/otp")
  .post(
    userExistanceForRegisterCheck,
    OtpQuotaValidator,
    registrationOTPController,
  );
router
  .route("/register/validateOtp")
  .post(userExistanceForRegisterCheck, registrationOptValidatorController);
// router.route("/register/completeRegistration").post()

// router.route("/login/otp").post()
// router.route("/login").post()

export default router;
