import { useState, useEffect } from "react";
import { User, Mail, Phone, Save, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

function Profile() {
    const { user, token } = useAuth();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        mobile: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (user) {
            setFormData({
                fullName: user.fullName || "",
                email: user.email || "",
                mobile: user.mobile || ""
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            setLoading(true);

            await API.put(
                "/users/profile",
                {
                    fullName: formData.fullName,
                    mobile: formData.mobile
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Profile updated successfully!");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update profile. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-14">

            <div className="mx-auto max-w-4xl">

                {/* HEADER */}
                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-gray-900">
                        My Profile
                    </h1>

                    <p className="mt-3 text-gray-500">
                        View and manage your TravelMate account information.
                    </p>
                </div>

                {/* PROFILE CARD */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

                    <div className="bg-blue-600 px-8 py-10 text-white">

                        <div className="flex flex-wrap items-center gap-5">

                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl font-bold text-blue-600">
                                {formData.fullName
                                    ? formData.fullName.charAt(0).toUpperCase()
                                    : "U"}
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold">
                                    {formData.fullName || "Traveller"}
                                </h2>

                                <p className="mt-2 text-blue-100">
                                    TravelMate Member
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* FORM */}
                    <form onSubmit={handleSubmit} className="p-8">

                        <h3 className="mb-7 text-xl font-bold text-gray-900">
                            Personal Information
                        </h3>

                        {/* FULL NAME */}
                        <div className="mb-6">

                            <label className="mb-2 block font-semibold text-gray-700">
                                Full Name
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                                <User size={19} className="text-blue-600" />

                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                    className="w-full outline-none"
                                />
                            </div>

                        </div>

                        {/* EMAIL */}
                        <div className="mb-6">

                            <label className="mb-2 block font-semibold text-gray-700">
                                Email Address
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                                <Mail size={19} className="text-blue-600" />

                                <input
                                    type="email"
                                    value={formData.email}
                                    disabled
                                    className="w-full bg-transparent text-gray-500 outline-none"
                                />

                                <ShieldCheck size={19} className="text-green-600" />
                            </div>

                            <p className="mt-2 text-xs text-gray-400">
                                Your verified email cannot be changed here.
                            </p>

                        </div>

                        {/* MOBILE */}
                        <div className="mb-8">

                            <label className="mb-2 block font-semibold text-gray-700">
                                Mobile Number
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                                <Phone size={19} className="text-blue-600" />

                                <input
                                    type="tel"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    maxLength="10"
                                    required
                                    className="w-full outline-none"
                                />
                            </div>

                        </div>

                        {/* MESSAGES */}
                        {error && (
                            <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {message && (
                            <div className="mb-5 rounded-xl bg-green-50 p-4 text-sm text-green-700">
                                {message}
                            </div>
                        )}

                        {/* BUTTON */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                        >
                            <Save size={19} />
                            {loading ? "Saving..." : "Save Changes"}
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Profile;