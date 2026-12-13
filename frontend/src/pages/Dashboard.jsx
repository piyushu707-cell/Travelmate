import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    MapPin,
    Plane,
    Compass,
    Wallet,
    CalendarDays,
    ArrowRight,
    Sparkles,
    Loader2,
    PlusCircle
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import API from "../services/api";

function Dashboard() {
    const { user } = useAuth();

    // ======================================
    // STATE
    // ======================================

    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ======================================
    // FETCH USER TRIPS
    // ======================================

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                setLoading(true);
                setError("");

                const token = localStorage.getItem("travelmate_token");

                if (!token) {
                    setTrips([]);
                    setError("Please log in to view your travel overview.");
                    return;
                }

                const response = await API.get("/trips", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success) {
                    setTrips(response.data.trips || []);
                } else {
                    setTrips([]);
                    setError(
                        response.data.message || "Unable to load your trips."
                    );
                }

            } catch (err) {
                console.error(
                    "Dashboard trips error:",
                    err.response?.data || err.message
                );

                setTrips([]);

                setError(
                    err.response?.data?.message ||
                    "Unable to load your trips. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchTrips();
    }, []);

    // ======================================
    // CALCULATE TRAVEL STATISTICS
    // ======================================

    const totalTrips = trips.length;

    const totalBudget = trips.reduce((total, trip) => {
        return total + (Number(trip.budget) || 0);
    }, 0);

    // Upcoming trips include trips starting today or later.
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingTrips = trips.filter((trip) => {
        if (!trip.startDate) return false;

        const startDate = new Date(trip.startDate);

        if (Number.isNaN(startDate.getTime())) return false;

        startDate.setHours(0, 0, 0, 0);

        return (
            startDate >= today &&
            trip.status !== "Completed"
        );
    }).length;

    // ======================================
    // FORMAT CURRENCY
    // ======================================

    const formatCurrency = (amount) => {
        return `₹${amount.toLocaleString("en-IN")}`;
    };

    // ======================================
    // DASHBOARD FEATURES
    // ======================================

    const features = [
        {
            title: "Plan a Trip",
            description: "Create a personalized travel itinerary.",
            icon: <Sparkles size={27} />,
            link: "/trip-planner",
            button: "Start Planning"
        },
        {
            title: "Explore Destinations",
            description: "Discover beautiful places around the world.",
            icon: <Compass size={27} />,
            link: "/explore",
            button: "Explore Now"
        },
        {
            title: "My Trips",
            description: "View and manage all your planned journeys.",
            icon: <Plane size={27} />,
            link: "/my-trips",
            button: "View Trips"
        }
    ];

    // ======================================
    // PAGE UI
    // ======================================

    return (
        <div className="min-h-screen bg-gray-50">

            {/* WELCOME SECTION */}

            <section className="bg-blue-600 px-6 py-14 text-white">

                <div className="mx-auto max-w-7xl">

                    <p className="mb-3 text-blue-100">
                        YOUR TRAVEL DASHBOARD
                    </p>

                    <h1 className="text-3xl font-bold md:text-4xl">
                        Welcome back, {user?.fullName || "Traveller"}! 👋
                    </h1>

                    <p className="mt-4 max-w-2xl text-blue-100">
                        Ready for your next adventure? Plan your journey,
                        discover new destinations and manage your travel budget.
                    </p>

                    <Link
                        to="/trip-planner"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-700"
                    >
                        <PlusCircle size={19} />
                        Plan a New Trip
                    </Link>

                </div>

            </section>

            {/* DASHBOARD CONTENT */}

            <section className="mx-auto max-w-7xl px-6 py-12">

                {/* QUICK STATS */}

                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                    Your Travel Overview
                </h2>

                {error && (
                    <div
                        role="alert"
                        className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        {error}
                    </div>
                )}

                <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {/* TOTAL TRIPS */}

                    <div className="rounded-2xl bg-white p-6 shadow-sm">

                        <div className="mb-4 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                            <Plane size={25} />
                        </div>

                        <p className="text-sm text-gray-500">
                            My Trips
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-gray-900">
                            {loading ? (
                                <Loader2 className="animate-spin" size={28} />
                            ) : (
                                totalTrips
                            )}
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Your planned journeys
                        </p>

                    </div>

                    {/* TOTAL BUDGET */}

                    <div className="rounded-2xl bg-white p-6 shadow-sm">

                        <div className="mb-4 inline-flex rounded-xl bg-green-50 p-3 text-green-600">
                            <Wallet size={25} />
                        </div>

                        <p className="text-sm text-gray-500">
                            Total Travel Budget
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-gray-900">
                            {loading ? (
                                <Loader2 className="animate-spin" size={28} />
                            ) : (
                                formatCurrency(totalBudget)
                            )}
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Budget across your trips
                        </p>

                    </div>

                    {/* UPCOMING TRIPS */}

                    <div className="rounded-2xl bg-white p-6 shadow-sm">

                        <div className="mb-4 inline-flex rounded-xl bg-purple-50 p-3 text-purple-600">
                            <CalendarDays size={25} />
                        </div>

                        <p className="text-sm text-gray-500">
                            Upcoming Trips
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-gray-900">
                            {loading ? (
                                <Loader2 className="animate-spin" size={28} />
                            ) : (
                                upcomingTrips
                            )}
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Your upcoming adventures
                        </p>

                    </div>

                </div>

                {/* QUICK ACTIONS */}

                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                    What Would You Like to Do?
                </h2>

                <div className="grid gap-6 md:grid-cols-3">

                    {features.map((feature) => (

                        <div
                            key={feature.title}
                            className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >

                            <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-4 text-blue-600">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-gray-900">
                                {feature.title}
                            </h3>

                            <p className="mt-3 leading-7 text-gray-500">
                                {feature.description}
                            </p>

                            <Link
                                to={feature.link}
                                className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
                            >
                                {feature.button}
                                <ArrowRight size={18} />
                            </Link>

                        </div>

                    ))}

                </div>

                {/* EMPTY TRIPS */}

                {!loading && trips.length === 0 && (

                    <div className="mt-12 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">

                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                            <MapPin size={30} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900">
                            Your Travel Story Starts Here!
                        </h3>

                        <p className="mx-auto mt-3 max-w-lg text-gray-500">
                            You haven't created any trips yet. Start planning
                            your first adventure with TravelMate.
                        </p>

                        <Link
                            to="/trip-planner"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Create Your First Trip
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                )}

                {/* EXISTING TRIPS */}

                {!loading && trips.length > 0 && (

                    <div className="mt-12 rounded-2xl bg-white p-6 shadow-sm">

                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                            <h3 className="text-xl font-bold text-gray-900">
                                Your Recent Trips
                            </h3>

                            <Link
                                to="/my-trips"
                                className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
                            >
                                View All Trips
                                <ArrowRight size={17} />
                            </Link>

                        </div>

                        <div className="space-y-4">

                            {trips.slice(0, 3).map((trip) => (

                                <div
                                    key={trip._id}
                                    className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
                                >

                                    <div>

                                        <h4 className="font-bold text-gray-900">
                                            {trip.endLocation ||
                                                trip.destinations?.[0] ||
                                                "Your Destination"}
                                        </h4>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {trip.startLocation} → {trip.endLocation}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {trip.startDate
                                                ? new Date(trip.startDate).toLocaleDateString("en-IN")
                                                : "Date not available"}
                                        </p>

                                    </div>

                                    <div className="flex items-center gap-4">

                                        <span className="font-bold text-green-700">
                                            {formatCurrency(Number(trip.budget) || 0)}
                                        </span>

                                        <Link
                                            to="/my-trips"
                                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                                            aria-label="View my trips"
                                        >
                                            <ArrowRight size={19} />
                                        </Link>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                )}

            </section>

        </div>
    );
}

export default Dashboard;