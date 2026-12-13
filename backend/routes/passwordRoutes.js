import express from "express";

import {
    sendPasswordResetOTP,
    resetPassword
} from "../controllers/passwordController.js";

const router = express.Router();

// Send password reset OTP
router.post("/send-otp", sendPasswordResetOTP);

// Reset password
router.post("/reset", resetPassword);

export default router;