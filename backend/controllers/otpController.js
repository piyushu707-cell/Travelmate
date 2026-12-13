import OTP from "../models/OTP.js";
import User from "../models/User.js";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";

// ============================================
// SEND OTP
// ============================================

export const sendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Find existing account
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        // Already verified accounts cannot request registration OTP
        if (existingUser && existingUser.isEmailVerified) {
            return res.status(409).json({
                success: false,
                message: "Email is already verified. Please login."
            });
        }

        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            return res.status(500).json({
                success: false,
                message: "Email credentials are missing in .env"
            });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        // Remove previous OTP
        await OTP.deleteMany({
            email: normalizedEmail
        });

        // Save OTP for 5 minutes
        await OTP.create({
            email: normalizedEmail,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000)
        });

        // Gmail transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: `"TravelMate" <${process.env.EMAIL_USER}>`,
            to: normalizedEmail,
            subject: "TravelMate Email Verification OTP",
            text: `Hello!

Your TravelMate verification OTP is: ${otp}

This OTP is valid for 5 minutes.

Please do not share this OTP with anyone.

Thank you,
TravelMate Team`
        });

        return res.status(200).json({
            success: true,
            message: "OTP email sent successfully",
            expiresIn: "5 minutes"
        });

    } catch (error) {
        console.error("Send OTP Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send OTP. Please try again."
        });
    }
};


// ============================================
// VERIFY OTP AND REGISTER / VERIFY EXISTING USER
// ============================================

export const verifyOTPAndRegister = async (req, res) => {
    try {
        const {
            fullName,
            email,
            mobile,
            password,
            otp
        } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const enteredOTP = String(otp).trim();

        if (!/^\d{6}$/.test(enteredOTP)) {
            return res.status(400).json({
                success: false,
                message: "OTP must contain exactly 6 digits"
            });
        }

        // Find saved OTP
        const savedOTP = await OTP.findOne({
            email: normalizedEmail
        });

        if (!savedOTP) {
            return res.status(400).json({
                success: false,
                message: "No OTP found. Please request a new OTP."
            });
        }

        if (savedOTP.otp !== enteredOTP) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP. Please enter the latest OTP."
            });
        }

        if (savedOTP.expiresAt.getTime() < Date.now()) {
            await OTP.deleteMany({
                email: normalizedEmail
            });

            return res.status(400).json({
                success: false,
                message: "OTP expired. Please request a new OTP."
            });
        }

        // Check whether the account already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        // ========================================
        // VERIFY EXISTING ACCOUNT
        // ========================================

        if (existingUser) {

            if (existingUser.isEmailVerified) {
                return res.status(409).json({
                    success: false,
                    message: "Email is already verified. Please login."
                });
            }

            existingUser.isEmailVerified = true;
            await existingUser.save();

            await OTP.deleteMany({
                email: normalizedEmail
            });

            return res.status(200).json({
                success: true,
                message: "Email verified successfully",
                user: {
                    id: existingUser._id,
                    fullName: existingUser.fullName,
                    email: existingUser.email,
                    mobile: existingUser.mobile,
                    isEmailVerified: existingUser.isEmailVerified
                }
            });
        }

        // ========================================
        // REGISTER NEW ACCOUNT
        // ========================================

        if (!fullName || !mobile || !password) {
            return res.status(400).json({
                success: false,
                message: "Full name, mobile number and password are required for registration"
            });
        }

        const normalizedMobile = String(mobile).trim();

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        const existingMobile = await User.findOne({
            mobile: normalizedMobile
        });

        if (existingMobile) {
            return res.status(409).json({
                success: false,
                message: "Mobile number is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName: fullName.trim(),
            email: normalizedEmail,
            mobile: normalizedMobile,
            password: hashedPassword,
            isEmailVerified: true
        });

        await OTP.deleteMany({
            email: normalizedEmail
        });

        return res.status(201).json({
            success: true,
            message: "Email verified and account created successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                mobile: user.mobile,
                isEmailVerified: user.isEmailVerified
            }
        });

    } catch (error) {
        console.error("Verify OTP Error:", error);

        return res.status(500).json({
            success: false,
            message: "Account verification failed"
        });
    }
};