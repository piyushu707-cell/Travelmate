import User from "../models/User.js";
import OTP from "../models/OTP.js";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";

// ======================================
// SEND PASSWORD RESET OTP
// ======================================

export const sendPasswordResetOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Check whether the account exists
        const user = await User.findOne({
            email: normalizedEmail,
            isEmailVerified: true
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Verified account not found"
            });
        }

        // Check email configuration
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            return res.status(500).json({
                success: false,
                message: "Email configuration is missing"
            });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        // Delete previous OTP
        await OTP.deleteMany({ email: normalizedEmail });

        // Save OTP for 5 minutes
        await OTP.create({
            email: normalizedEmail,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000)
        });

        // Configure email
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Send OTP
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: normalizedEmail,
            subject: "TravelMate Password Reset OTP",
            text: `Your TravelMate password reset OTP is ${otp}. It is valid for 5 minutes. Do not share it with anyone.`
        });

        return res.status(200).json({
            success: true,
            message: "Password reset OTP sent successfully"
        });

    } catch (error) {
        console.error("Send Password OTP Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send password reset OTP"
        });
    }
};


// ======================================
// RESET PASSWORD
// ======================================

export const resetPassword = async (req, res) => {
    try {
        const {
            email,
            otp,
            newPassword,
            confirmPassword
        } = req.body;

        if (!email || !otp || !newPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }

        // Find OTP
        const savedOTP = await OTP.findOne({
            email: normalizedEmail
        });

        if (!savedOTP) {
            return res.status(400).json({
                success: false,
                message: "OTP not found. Request a new OTP."
            });
        }

        if (savedOTP.otp !== String(otp).trim()) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        if (savedOTP.expiresAt.getTime() < Date.now()) {
            await OTP.deleteMany({ email: normalizedEmail });

            return res.status(400).json({
                success: false,
                message: "OTP expired. Request a new OTP."
            });
        }

        // Find verified user
        const user = await User.findOne({
            email: normalizedEmail,
            isEmailVerified: true
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Verified account not found"
            });
        }

        // Hash new password
        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        // Delete used OTP
        await OTP.deleteMany({
            email: normalizedEmail
        });

        return res.status(200).json({
            success: true,
            message: "Password reset successfully. Please login."
        });

    } catch (error) {
        console.error("Reset Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Password reset failed"
        });
    }
};