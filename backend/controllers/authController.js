import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

// REGISTER USER
// Registration is handled by OTP verification in otpController.js.


// LOGIN USER
export const loginUser = async (req, res) => {
    try {

        // Debug: Check received request fields without exposing passwords
        console.log("LOGIN REQUEST RECEIVED");
        console.log("Request Body:", {
            identifierReceived: Boolean(req.body?.identifier),
            passwordReceived: Boolean(req.body?.password)
        });

        // Check request body
        if (!req.body || typeof req.body !== "object") {
            return res.status(400).json({
                success: false,
                message: "Invalid request body."
            });
        }

        const { identifier, password } = req.body;

        // Validate required fields
        if (
            typeof identifier !== "string" ||
            typeof password !== "string" ||
            !identifier.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Email/mobile number and password are required."
            });
        }

        const normalizedIdentifier = identifier.trim().toLowerCase();

        // Find user using email or mobile number
        const user = await User.findOne({
            $or: [
                { email: normalizedIdentifier },
                { mobile: identifier.trim() }
            ]
        });

        // Check user existence
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email/mobile number or password."
            });
        }

        // Check email verification
        if (!user.isEmailVerified) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email before logging in."
            });
        }

        // Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email/mobile number or password."
            });
        }

        // Generate JWT
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is missing in environment variables.");

            return res.status(500).json({
                success: false,
                message: "Server authentication configuration error."
            });
        }

        const token = generateToken(user._id);

        // Successful login
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                mobile: user.mobile,
                isEmailVerified: user.isEmailVerified
            }
        });

    } catch (error) {

        console.error("Login Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }
};