import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plane, Mail, Lock, ArrowLeft } from "lucide-react";
import API from "../services/api";

function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // SEND RESET OTP
    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!email.trim()) {
            setError("Please enter your registered email.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/password/send-otp", {
                email: email.trim().toLowerCase()
            });

            setOtpSent(true);
            setMessage(response.data.message || "OTP sent successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to send OTP."
            );
        } finally {
            setLoading(false);
        }
    };

    // RESET PASSWORD
    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter a valid 6-digit OTP.");
            return;
        }

        if (newPassword.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/password/reset", {
                email: email.trim().toLowerCase(),
                otp,
                newPassword,
                confirmPassword
            });

            setMessage(response.data.message || "Password reset successfully.");

            setTimeout(() => {
                navigate("/login");
            }, 1800);

        } catch (err) {
            setError(
                err.response?.data?.message || "Password reset failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-5 py-16">

            <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-xl sm:p-12">

                <div className="mb-8 text-center">

                    <div className="mb-5 flex justify-center">
                        <div className="rounded-2xl bg-blue-50 p-4 text-blue-600">
                            <Plane size={35} />
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Forgot Password?
                    </h1>

                    <p className="mt-3 leading-7 text-gray-500">
                        {otpSent
                            ? "Enter the OTP sent to your email and create a new password."
                            : "Enter your registered email address to receive a password reset OTP."
                        }
                    </p>

                </div>

                <form onSubmit={otpSent ? handleResetPassword : handleSendOTP}>

                    {/* EMAIL */}
                    <div className="mb-5">

                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                            <Mail size={19} className="text-gray-400" />

                            <input
                                type="email"
                                placeholder="Enter registered email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={otpSent}
                                required
                                className="w-full outline-none"
                            />
                        </div>

                    </div>

                    {/* RESET FIELDS */}
                    {otpSent && (
                        <>
                            <div className="mb-5">

                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Verification OTP
                                </label>

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    maxLength="6"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(e.target.value.replace(/\D/g, ""))
                                    }
                                    required
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-center text-xl tracking-[8px] outline-none focus:border-blue-500"
                                />

                            </div>

                            <div className="mb-5">

                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    New Password
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                                    <Lock size={19} className="text-gray-400" />

                                    <input
                                        type="password"
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                        className="w-full outline-none"
                                    />
                                </div>

                            </div>

                            <div className="mb-5">

                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Confirm New Password
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                                    <Lock size={19} className="text-gray-400" />

                                    <input
                                        type="password"
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                        className="w-full outline-none"
                                    />
                                </div>

                            </div>
                        </>
                    )}

                    {/* ERROR */}
                    {error && (
                        <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {/* SUCCESS */}
                    {message && (
                        <div className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                    >
                        {loading
                            ? "Please wait..."
                            : otpSent
                                ? "Reset Password"
                                : "Send Reset OTP"
                        }
                    </button>

                </form>

                <div className="mt-7 text-center">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
                    >
                        <ArrowLeft size={17} />
                        Back to Login
                    </Link>
                </div>

            </div>

        </div>
    );
}

export default ForgotPassword;