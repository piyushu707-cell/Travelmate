import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    MapPin,
    CalendarDays,
    Users,
    Wallet,
    Plane,
    PlusCircle,
    Search,
    Trash2,
    ChevronDown,
    ChevronUp,
    CheckCircle,
    Utensils,
    ExternalLink,
    Coffee,
    Sun,
    Moon,
    Car,
    Bike,
    Bus,
    Route,
    Navigation
} from "lucide-react";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function MyTrips() {
    const { token } = useAuth();

    const [search, setSearch] = useState("");
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [expandedTrips, setExpandedTrips] = useState([]);

    const fetchTrips = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/trips", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTrips(response.data.trips || []);
        } catch (err) {
            console.error("Fetch Trips Error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load your trips."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchTrips();
        }
    }, [token]);

    const toggleItinerary = (id) => {
        setExpandedTrips((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    const deleteTrip = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this trip?"
        );

        if (!confirmed) return;

        try {
            await API.delete(`/trips/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTrips((previous) =>
                previous.filter((trip) => trip._id !== id)
            );

            alert("Trip deleted successfully!");
        } catch (err) {
            console.error("Delete Trip Error:", err);
            alert(
                err.response?.data?.message ||
                "Unable to delete trip."
            );
        }
    };

    const filteredTrips = trips.filter((trip) => {
        const destinationText = (trip.destinations || []).join(" ");

        return (
            destinationText.toLowerCase().includes(search.toLowerCase()) ||
            trip.startLocation?.toLowerCase().includes(search.toLowerCase())
        );
    });

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const getMealOptions = (day, mealType) => {
        const options = day.meals?.[mealType];

        if (!options) return [];

        return Array.isArray(options) ? options : [options];
    };

    const mealSections = [
        {
            key: "breakfast",
            title: "Breakfast",
            time: "Morning",
            Icon: Coffee
        },
        {
            key: "lunch",
            title: "Lunch",
            time: "Afternoon",
            Icon: Sun
        },
        {
            key: "dinner",
            title: "Dinner",
            time: "Evening",
            Icon: Moon
        }
    ];

    // Generate a Google Maps directions URL.
    // This opens Google Maps; it does not calculate route data inside TravelMate.
    const getRouteUrl = (trip) => {
        const start = trip.startLocation || "";
        const destination = (trip.destinations || []).join(", ");

        if (!start || !destination) return "";

        const mode = trip.transport?.mode?.toLowerCase();

        const travelMode =
            mode === "bus"
                ? "transit"
                : "driving";

        if (trip.transport?.routeUrl) {
            return trip.transport.routeUrl;
        }

        return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
            start
        )}&destination=${encodeURIComponent(
            destination
        )}&travelmode=${travelMode}`;
    };

    const getTransportIcon = (mode) => {
        switch (mode?.toLowerCase()) {
            case "car":
                return Car;
            case "bike":
                return Bike;
            case "bus":
                return Bus;
            default:
                return Route;
        }
    };

    const renderTransport = (trip) => {
        const transport = trip.transport || {};
        const TransportIcon = getTransportIcon(transport.mode);
        const routeUrl = getRouteUrl(trip);

        return (
            <div className="mb-7 overflow-hidden rounded-2xl border border-blue-200 bg-white">
                <div className="flex items-center gap-3 bg-blue-600 px-5 py-4 text-white">
                    <Route size={23} />

                    <div>
                        <h5 className="text-lg font-bold">
                            Journey & Transport Details
                        </h5>
                        <p className="text-sm text-blue-100">
                            Your travel route and transportation information
                        </p>
                    </div>
                </div>

                <div className="p-5">
                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="rounded-xl bg-blue-50 p-4">
                            <p className="mb-2 text-sm text-gray-500">
                                Starting Point
                            </p>

                            <div className="flex items-center gap-2 font-bold text-gray-900">
                                <MapPin size={19} className="text-blue-600" />
                                {trip.startLocation || "Not specified"}
                            </div>
                        </div>

                        <div className="rounded-xl bg-blue-50 p-4">
                            <p className="mb-2 text-sm text-gray-500">
                                Destination
                            </p>

                            <div className="flex items-center gap-2 font-bold text-gray-900">
                                <Navigation size={19} className="text-blue-600" />
                                {(trip.destinations || []).join(", ") || "Not specified"}
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-gray-100 p-4">
                        <p className="mb-3 text-sm text-gray-500">
                            Selected Transport
                        </p>

                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-green-100 p-3 text-green-700">
                                <TransportIcon size={25} />
                            </div>

                            <div>
                                <p className="font-bold text-gray-900">
                                    {transport.mode || "Transport mode not saved"}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {transport.mode
                                        ? `Travel by ${transport.mode.toLowerCase()}`
                                        : "This trip was saved without transport information."}
                                </p>
                            </div>
                        </div>
                    </div>

                    {transport.mode?.toLowerCase() === "bus" && (
                        <div className="mt-5 grid gap-4 md:grid-cols-2">
                            <div className="rounded-xl bg-orange-50 p-4">
                                <p className="text-sm text-gray-500">
                                    Boarding Point
                                </p>

                                <p className="mt-1 font-semibold text-gray-900">
                                    {transport.boardingPoint || "Not provided"}
                                </p>
                            </div>

                            <div className="rounded-xl bg-orange-50 p-4">
                                <p className="text-sm text-gray-500">
                                    Drop-off Point
                                </p>

                                <p className="mt-1 font-semibold text-gray-900">
                                    {transport.dropOffPoint || "Not provided"}
                                </p>
                            </div>
                        </div>
                    )}

                    {transport.distance > 0 && (
                        <div className="mt-5 rounded-xl bg-gray-50 p-4">
                            <p className="text-sm text-gray-500">
                                Saved Route Distance
                            </p>

                            <p className="mt-1 font-bold text-gray-900">
                                {transport.distance} km
                            </p>
                        </div>
                    )}

                    {transport.estimatedDuration && (
                        <div className="mt-4 rounded-xl bg-gray-50 p-4">
                            <p className="text-sm text-gray-500">
                                Saved Estimated Duration
                            </p>

                            <p className="mt-1 font-bold text-gray-900">
                                {transport.estimatedDuration}
                            </p>
                        </div>
                    )}

                    {routeUrl ? (
                        <div className="mt-5">
                            <a
                                href={routeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 font-bold text-white transition hover:bg-green-700 sm:w-auto"
                            >
                                <Navigation size={20} />
                                View Route on Google Maps
                                <ExternalLink size={17} />
                            </a>

                            <p className="mt-3 text-xs text-gray-500">
                                Google Maps will show available directions and
                                route information for your selected journey.
                            </p>
                        </div>
                    ) : (
                        <p className="mt-5 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">
                            Route information is unavailable because the starting
                            point or destination is missing.
                        </p>
                    )}
                </div>
            </div>
        );
    };

    const renderMeals = (day) => {
        const hasMeals = mealSections.some(
            (meal) => getMealOptions(day, meal.key).length > 0
        );

        if (!hasMeals) {
            return (
                <div className="mt-5 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
                    <p className="font-semibold text-yellow-800">
                        Meal recommendations are not available for this day.
                    </p>
                </div>
            );
        }

        return (
            <div className="mt-6">
                <div className="mb-4 flex items-center gap-2">
                    <Utensils className="text-orange-600" size={22} />

                    <h5 className="text-xl font-bold text-gray-900">
                        Food & Restaurant Recommendations
                    </h5>
                </div>

                <div className="space-y-5">
                    {mealSections.map(({ key, title, time, Icon }) => {
                        const options = getMealOptions(day, key);

                        return (
                            <div
                                key={key}
                                className="rounded-xl border border-orange-100 bg-white p-5"
                            >
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
                                        <Icon size={21} />
                                    </div>

                                    <div>
                                        <h6 className="font-bold text-gray-900">
                                            {title}
                                        </h6>

                                        <p className="text-xs text-gray-500">
                                            {time}
                                        </p>
                                    </div>
                                </div>

                                {options.length > 0 ? (
                                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                        {options.map((option, index) => {
                                            const name =
                                                typeof option === "string"
                                                    ? option
                                                    : option.name || "Restaurant suggestion";

                                            const description =
                                                typeof option === "string"
                                                    ? ""
                                                    : option.description || "";

                                            const mapUrl =
                                                typeof option === "string"
                                                    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`
                                                    : option.mapUrl ||
                                                      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`;

                                            return (
                                                <div
                                                    key={option._id || index}
                                                    className="overflow-hidden rounded-xl border border-gray-100 bg-gray-50"
                                                >
                                                    {typeof option !== "string" && option.imageUrl && (
                                                        <img
                                                            src={option.imageUrl}
                                                            alt={name}
                                                            className="h-36 w-full object-cover"
                                                            onError={(e) => {
                                                                e.currentTarget.style.display = "none";
                                                            }}
                                                        />
                                                    )}

                                                    <div className="p-4">
                                                        <h6 className="font-bold text-gray-900">
                                                            {name}
                                                        </h6>

                                                        {description && (
                                                            <p className="mt-2 text-sm text-gray-600">
                                                                {description}
                                                            </p>
                                                        )}

                                                        <a
                                                            href={mapUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                                                        >
                                                            View on Google Maps
                                                            <ExternalLink size={15} />
                                                        </a>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        No {title.toLowerCase()} suggestions added.
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="bg-blue-600 px-6 py-14 text-white">
                <div className="mx-auto max-w-7xl">
                    <p className="mb-3 font-semibold text-blue-100">
                        YOUR JOURNEY
                    </p>

                    <h1 className="text-4xl font-bold">
                        My Trips
                    </h1>

                    <p className="mt-4 text-blue-100">
                        Manage your trips, routes, daily activities and food recommendations.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-12">
                <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Your Planned Trips
                        </h2>

                        <p className="mt-2 text-gray-500">
                            {trips.length} trips in your travel list
                        </p>
                    </div>

                    <Link
                        to="/trip-planner"
                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        <PlusCircle size={19} />
                        Create New Trip
                    </Link>
                </div>

                <div className="mb-8 flex max-w-md items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
                    <Search size={19} className="text-gray-400" />

                    <input
                        type="text"
                        placeholder="Search your trips..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full outline-none"
                    />
                </div>

                {loading ? (
                    <div className="rounded-2xl bg-white px-6 py-16 text-center">
                        Loading your trips...
                    </div>
                ) : error ? (
                    <div className="rounded-2xl bg-white px-6 py-16 text-center">
                        <p className="font-semibold text-red-600">
                            {error}
                        </p>

                        <button
                            onClick={fetchTrips}
                            className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white"
                        >
                            Try Again
                        </button>
                    </div>
                ) : filteredTrips.length > 0 ? (
                    <div className="space-y-8">
                        {filteredTrips.map((trip) => {
                            const itinerary = trip.itinerary || [];
                            const isExpanded = expandedTrips.includes(trip._id);

                            return (
                                <div
                                    key={trip._id}
                                    className="overflow-hidden rounded-2xl bg-white shadow-sm"
                                >
                                    <div className="flex h-40 items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-500">
                                        <Plane size={55} className="text-white" />
                                    </div>

                                    <div className="p-6">
                                        <div className="flex flex-wrap items-start justify-between gap-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-gray-900">
                                                    {(trip.destinations || []).join(", ") || "New Trip"}
                                                </h3>

                                                <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                                                    <MapPin size={16} className="text-blue-600" />
                                                    Starting from: {trip.startLocation}
                                                </p>
                                            </div>

                                            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                                                {trip.status || "Planning"}
                                            </span>
                                        </div>

                                        <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
                                            <div>
                                                <CalendarDays className="mb-2 text-blue-600" />

                                                <p className="text-xs text-gray-400">
                                                    Start Date
                                                </p>

                                                <p className="font-semibold">
                                                    {formatDate(trip.startDate)}
                                                </p>
                                            </div>

                                            <div>
                                                <CalendarDays className="mb-2 text-blue-600" />

                                                <p className="text-xs text-gray-400">
                                                    End Date
                                                </p>

                                                <p className="font-semibold">
                                                    {formatDate(trip.endDate)}
                                                </p>
                                            </div>

                                            <div>
                                                <Users className="mb-2 text-blue-600" />

                                                <p className="text-xs text-gray-400">
                                                    Travellers
                                                </p>

                                                <p className="font-semibold">
                                                    {trip.travellers} People
                                                </p>
                                            </div>

                                            <div>
                                                <Wallet className="mb-2 text-blue-600" />

                                                <p className="text-xs text-gray-400">
                                                    Budget
                                                </p>

                                                <p className="font-semibold">
                                                    ₹{Number(trip.budget || 0).toLocaleString("en-IN")}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-7 border-t border-gray-100 pt-5">
                                            <button
                                                onClick={() => toggleItinerary(trip._id)}
                                                className="flex w-full items-center justify-between rounded-xl bg-blue-50 px-5 py-4 font-bold text-blue-700 hover:bg-blue-100"
                                            >
                                                <span>
                                                    {isExpanded
                                                        ? "Hide Daily Itinerary"
                                                        : "View Full Daily Itinerary & Route"}
                                                </span>

                                                {isExpanded ? <ChevronUp /> : <ChevronDown />}
                                            </button>

                                            {isExpanded && (
                                                <div className="mt-6">
                                                    {/* TRANSPORT AND ROUTE */}
                                                    {renderTransport(trip)}

                                                    {itinerary.length > 0 ? (
                                                        <div className="space-y-6">
                                                            {itinerary.map((day, index) => (
                                                                <div
                                                                    key={day._id || index}
                                                                    className="rounded-2xl border border-blue-100 bg-blue-50 p-6"
                                                                >
                                                                    <div className="mb-4 flex items-center gap-3">
                                                                        <div className="rounded-xl bg-blue-600 p-3 text-white">
                                                                            <CalendarDays size={22} />
                                                                        </div>

                                                                        <div>
                                                                            <p className="text-sm font-semibold text-blue-600">
                                                                                DAY {day.day || index + 1}
                                                                            </p>

                                                                            <h4 className="text-lg font-bold text-gray-900">
                                                                                {day.title || `Day ${index + 1} Plan`}
                                                                            </h4>
                                                                        </div>
                                                                    </div>

                                                                    <div className="space-y-3">
                                                                        {(day.activities || []).map(
                                                                            (activity, activityIndex) => (
                                                                                <div
                                                                                    key={activityIndex}
                                                                                    className="flex items-start gap-3 rounded-xl bg-white p-4"
                                                                                >
                                                                                    <CheckCircle
                                                                                        size={19}
                                                                                        className="mt-1 shrink-0 text-green-600"
                                                                                    />

                                                                                    <p className="text-gray-700">
                                                                                        {typeof activity === "string"
                                                                                            ? activity
                                                                                            : activity.description ||
                                                                                              activity.activity ||
                                                                                              JSON.stringify(activity)}
                                                                                    </p>
                                                                                </div>
                                                                            )
                                                                        )}
                                                                    </div>

                                                                    {renderMeals(day)}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <div className="rounded-xl bg-yellow-50 p-5 text-yellow-800">
                                                            <p className="font-semibold">
                                                                No daily itinerary found for this trip.
                                                            </p>

                                                            <p className="mt-2 text-sm">
                                                                Create a new trip to generate and save its daily plan.
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mt-5 flex justify-end">
                                            <button
                                                onClick={() => deleteTrip(trip._id)}
                                                className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                                            >
                                                <Trash2 size={16} />
                                                Delete Trip
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="rounded-2xl bg-white px-6 py-16 text-center">
                        <Plane size={45} className="mx-auto mb-5 text-gray-400" />

                        <h3 className="text-xl font-bold text-gray-900">
                            No Trips Found
                        </h3>

                        <p className="mt-3 text-gray-500">
                            Create a new trip or try another search.
                        </p>

                        <Link
                            to="/trip-planner"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
                        >
                            <PlusCircle size={18} />
                            Plan a Trip
                        </Link>
                    </div>
                )}
            </section>
        </div>
    );
}

export default MyTrips;