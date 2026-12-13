import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plane, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!identifier.trim() || !password) {
            setError("Please enter your email/mobile and password.");
            return;
        }

        try {
            setLoading(true);

            await login(identifier.trim(), password);

            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-5 py-16">

            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

                {/* LEFT SIDE */}
                <div className="hidden flex-col justify-center bg-blue-600 p-12 text-white md:flex">

                    <Plane size={45} className="mb-8" />

                    <h1 className="text-4xl font-bold leading-tight">
                        Welcome Back to TravelMate!
                    </h1>

                    <p className="mt-5 leading-8 text-blue-100">
                        Your next adventure is waiting. Sign in to manage
                        your trips, explore destinations and create
                        unforgettable travel experiences.
                    </p>

                    <div className="mt-10 rounded-2xl bg-white/10 p-6">
                        <p className="text-lg font-semibold">
                            Explore. Plan. Experience.
                        </p>
                        <p className="mt-2 text-sm text-blue-100">
                            Your journey begins here.
                        </p>
                    </div>

                </div>

                {/* RIGHT SIDE */}
                <div className="p-8 sm:p-12">

                    <div className="mb-8 text-center md:text-left">

                        <div className="mb-5 flex items-center justify-center gap-2 md:justify-start">
                            <Plane size={27} className="text-blue-600" />
                            <span className="text-2xl font-bold text-gray-900">
                                TravelMate
                            </span>
                        </div>

                        <h2 className="text-3xl font-bold text-gray-900">
                            Login to Account
                        </h2>

                        <p className="mt-3 text-gray-500">
                            Enter your details to access your account.
                        </p>

                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* EMAIL OR MOBILE */}
                        <div className="mb-5">

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email or Mobile Number
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-blue-500">

                                <Mail size={19} className="text-gray-400" />

                                <input
                                    type="text"
                                    placeholder="Enter email or mobile number"
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    className="w-full outline-none"
                                />

                            </div>
                        </div>

                        {/* PASSWORD */}
                        <div className="mb-3">

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Password
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-blue-500">

                                <Lock size={19} className="text-gray-400" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full outline-none"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-gray-400"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>

                            </div>
                        </div>

                        {/* FORGOT PASSWORD */}
                        <div className="mb-6 text-right">
                            <Link
                                to="/forgot-password"
                                className="text-sm font-semibold text-blue-600 hover:underline"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {/* ERROR */}
                        {error && (
                            <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* LOGIN BUTTON */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* REGISTER LINK */}
                    <p className="mt-7 text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="font-bold text-blue-600 hover:underline"
                        >
                            Create Account
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;