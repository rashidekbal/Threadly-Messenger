import { Router } from "express";
import {
  completeUserOnboarding,
  loginController,
  loginOTPController,
  logoutController,
  registrationOTPController,
  registrationOptValidatorController,
  updateProfilePicAsRegistrationStep,
  userIdAvailabilityCheck,
} from "../controller/auth.ts";
import {
  userExistanceForLoginCheck,
  userExistanceForRegisterCheck,
} from "../middlewares/userCheck.ts";
import { OtpQuotaValidator } from "../middlewares/otpLimitWindow.ts";
import registrationTokenValidator from "../middlewares/registrationTokenValidator.ts";
import loginValidator from "../middlewares/loginValidator.ts";
import { upload } from "../libs/multer.ts";
import useridAvailabilityCheck from "../middlewares/userIdAvailabilityCheck.ts";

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

router
  .route("/register/uploadProfile")
  .post(
    registrationTokenValidator,
    upload.single("profile"),
    updateProfilePicAsRegistrationStep,
  );

router
  .route("/register/checkUidAvailability")
  .post(useridAvailabilityCheck, userIdAvailabilityCheck);

router
  .route("/register/completeRegistration")
  .post(
    registrationTokenValidator,
    useridAvailabilityCheck,
    completeUserOnboarding,
  );

router
  .route("/login/otp")
  .post(userExistanceForLoginCheck, OtpQuotaValidator, loginOTPController);

router.route("/login").post(userExistanceForLoginCheck, loginController);

router.route("/logout").post(loginValidator, logoutController);

export default router;
