import express from "express";

import {
    sendOTP,
    verifyOTPAndRegister
} from "../controllers/otpController.js";

const router = express.Router();

// Send OTP
router.post("/send", sendOTP);

// Verify OTP and create account
router.post("/verify-register", verifyOTPAndRegister);

export default router;