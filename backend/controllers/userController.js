import User from "../models/User.js";

// GET USER PROFILE
export const getUserProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE USER PROFILE
export const updateUserProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { fullName, mobile } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Update full name
        if (fullName !== undefined) {
            if (
                typeof fullName !== "string" ||
                !fullName.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please enter a valid full name"
                });
            }

            user.fullName = fullName.trim();
        }

        // Update mobile number
        if (mobile !== undefined) {
            const cleanedMobile = String(mobile).trim();

            if (!/^[0-9]{10}$/.test(cleanedMobile)) {
                return res.status(400).json({
                    success: false,
                    message: "Please enter a valid 10-digit mobile number"
                });
            }

            user.mobile = cleanedMobile;
        }

        await user.save();

        const updatedUser = await User.findById(userId)
            .select("-password");

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This mobile number is already registered"
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};