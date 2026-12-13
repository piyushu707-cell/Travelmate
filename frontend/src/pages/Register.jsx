import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
Plane,
User,
Mail,
Phone,
Lock,
Eye,
EyeOff,
ShieldCheck,
ArrowRight,
CheckCircle
} from "lucide-react";

import API from "../services/api";

function Register() {
const navigate = useNavigate();

const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
});

const [otp, setOtp] = useState("");
const [otpSent, setOtpSent] = useState(false);
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [loading, setLoading] = useState(false);
const [message, setMessage] = useState("");
const [error, setError] = useState("");

const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
};

// SEND EMAIL OTP
const handleSendOTP = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const { fullName, email, mobile, password, confirmPassword } = formData;

    if (!fullName.trim() || !email.trim() || !mobile || !password || !confirmPassword) {
        setError("Please fill in all fields.");
        return;
    }

    if (password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError("Please enter a valid 10-digit Indian mobile number.");
        return;
    }

    try {
        setLoading(true);

        const response = await API.post("/otp/send", {
            email: email.trim().toLowerCase()
        });

        setOtpSent(true);
        setMessage(response.data.message || "OTP sent to your email.");
    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Unable to send OTP. Please try again."
        );
    } finally {
        setLoading(false);
    }
};

// VERIFY OTP AND REGISTER
const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!/^\d{6}$/.test(otp)) {
        setError("Please enter a valid 6-digit OTP.");
        return;
    }

    try {
        setLoading(true);

        const response = await API.post("/otp/verify-register", {
            fullName: formData.fullName.trim(),
            email: formData.email.trim().toLowerCase(),
            mobile: formData.mobile.trim(),
            password: formData.password,
            otp: otp.trim()
        });

        setMessage(
            response.data.message || "Registration successful!"
        );

        setTimeout(() => {
            navigate("/login");
        }, 1500);

    } catch (err) {
        setError(
            err.response?.data?.message ||
            "OTP verification failed."
        );
    } finally {
        setLoading(false);
    }
};

const inputClass =
    "block w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60";

const iconClass =
    "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400";

return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:py-14">

        <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

            {/* LEFT INFORMATION SECTION */}
            <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-10 text-white lg:flex xl:p-14">

                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
                <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-white/10" />

                <div className="relative z-10">

                    <div className="mb-16 flex items-center gap-3">
                        <div className="rounded-xl bg-white/15 p-3">
                            <Plane size={30} />
                        </div>

                        <span className="text-3xl font-bold">
                            TravelMate
                        </span>
                    </div>

                    <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-blue-100">
                        Discover · Plan · Explore
                    </p>

                    <h1 className="max-w-md text-4xl font-extrabold leading-tight xl:text-5xl">
                        Start Your Journey with TravelMate!
                    </h1>

                    <p className="mt-7 max-w-md text-base leading-8 text-blue-100">
                        Create your account and discover destinations,
                        plan personalized journeys, and manage your
                        travel budget in one place.
                    </p>

                </div>

                <div className="relative z-10 mt-12 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                        <ShieldCheck size={29} />
                    </div>

                    <h3 className="text-xl font-bold">
                        Secure Registration
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-blue-100">
                        Your email is verified using a one-time password
                        to help protect your TravelMate account.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm text-blue-100">
                        <CheckCircle size={17} />
                        Email OTP Verification
                    </div>

                </div>
            </div>

            {/* RIGHT REGISTRATION SECTION */}
            <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12 xl:p-14">

                <div className="w-full max-w-md">

                    {/* HEADING */}
                    <div className="mb-8">

                        <div className="mb-5 flex items-center gap-2 lg:hidden">
                            <Plane size={28} className="text-blue-600" />

                            <span className="text-2xl font-bold text-gray-900">
                                TravelMate
                            </span>
                        </div>

                        <div className="mb-3 hidden h-12 w-12 items-center justify-center rounded-xl bg-blue-100 lg:flex">
                            <User size={25} className="text-blue-600" />
                        </div>

                        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            {otpSent ? "Verify Your Email" : "Create Account"}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
                            {otpSent
                                ? "Enter the verification code sent to your email address."
                                : "Register to begin your travel adventure."}
                        </p>

                    </div>

                    {/* REGISTRATION FORM */}
                    <form
                        onSubmit={otpSent ? handleVerifyOTP : handleSendOTP}
                        className="space-y-5"
                    >

                        {/* FULL NAME */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Full Name
                            </label>

                            <div className="relative">
                                <User size={19} className={iconClass} />

                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    disabled={otpSent || loading}
                                    className={inputClass}
                                    autoComplete="name"
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail size={19} className={iconClass} />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={otpSent || loading}
                                    className={inputClass}
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        {/* MOBILE */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Mobile Number
                            </label>

                            <div className="relative">
                                <Phone size={19} className={iconClass} />

                                <input
                                    type="tel"
                                    name="mobile"
                                    placeholder="10-digit mobile number"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    disabled={otpSent || loading}
                                    maxLength={10}
                                    className={inputClass}
                                    autoComplete="tel"
                                />
                            </div>
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Password
                            </label>

                            <div className="relative">
                                <Lock size={19} className={iconClass} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Minimum 8 characters"
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={otpSent || loading}
                                    className={inputClass}
                                    autoComplete="new-password"
                                />

                                {!otpSent && (
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />
                                        }
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* CONFIRM PASSWORD */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Confirm Password
                            </label>

                            <div className="relative">
                                <Lock size={19} className={iconClass} />

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    disabled={otpSent || loading}
                                    className={inputClass}
                                    autoComplete="new-password"
                                />

                                {!otpSent && (
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                                        aria-label="Toggle confirm password visibility"
                                    >
                                        {showConfirmPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />
                                        }
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* OTP FIELD */}
                        {otpSent && (
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Verification OTP
                                </label>

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={6}
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(e.target.value.replace(/\D/g, ""))
                                    }
                                    disabled={loading}
                                    className="block w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-center text-xl tracking-[8px] outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                                />

                                <p className="mt-2 text-xs text-gray-500">
                                    Check your email for the verification code.
                                </p>
                            </div>
                        )}

                        {/* ERROR MESSAGE */}
                        {error && (
                            <div
                                role="alert"
                                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                            >
                                {error}
                            </div>
                        )}

                        {/* SUCCESS MESSAGE */}
                        {message && (
                            <div
                                role="status"
                                className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                            >
                                {message}
                            </div>
                        )}

                        {/* SUBMIT BUTTON */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading
                                ? "Please wait..."
                                : otpSent
                                    ? "Verify OTP & Register"
                                    : "Send Verification OTP"
                            }

                            {!loading && <ArrowRight size={19} />}
                        </button>

                        {/* EDIT DETAILS */}
                        {otpSent && (
                            <button
                                type="button"
                                onClick={() => {
                                    setOtpSent(false);
                                    setOtp("");
                                    setError("");
                                    setMessage("");
                                }}
                                disabled={loading}
                                className="w-full text-sm font-semibold text-blue-600 hover:underline"
                            >
                                Edit Registration Details
                            </button>
                        )}

                    </form>

                    {/* LOGIN LINK */}
                    <div className="mt-8 border-t border-gray-100 pt-6 text-center">

                        <p className="text-sm text-gray-600">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="font-bold text-blue-600 hover:text-blue-700 hover:underline"
                            >
                                Login
                            </Link>
                        </p>

                    </div>

                    {/* SECURITY NOTE */}
                    <p className="mt-5 text-center text-xs text-gray-400">
                        <ShieldCheck size={14} className="mr-1 inline" />
                        Your information is protected by TravelMate.
                    </p>

                </div>
            </div>

        </div>
    </div>
);

}

export default Register;