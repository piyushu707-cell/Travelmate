import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
    MapPin,
    CalendarDays,
    Users,
    Wallet,
    Sparkles,
    Mountain,
    Waves,
    Camera,
    Utensils,
    ArrowRight,
    Car,
    Bike,
    Bus,
    Navigation,
    Clock,
    Map,
    RotateCcw
} from "lucide-react";

import API from "../services/api";

// ==========================================
// DESTINATION PLACES
// ==========================================

const destinationPlaces = {
    Manali: [
        "Hadimba Temple",
        "Solang Valley",
        "Mall Road",
        "Atal Tunnel",
        "Old Manali",
        "Jogini Waterfall"
    ],

    Shimla: [
        "Mall Road",
        "The Ridge",
        "Jakhoo Temple",
        "Kufri",
        "Christ Church",
        "Green Valley"
    ],

    Jaipur: [
        "Hawa Mahal",
        "City Palace",
        "Amber Fort",
        "Jantar Mantar",
        "Jal Mahal",
        "Nahargarh Fort"
    ],

    Agra: [
        "Taj Mahal",
        "Agra Fort",
        "Mehtab Bagh",
        "Fatehpur Sikri",
        "Akbar's Tomb",
        "Sadar Bazaar"
    ],

    Goa: [
        "Baga Beach",
        "Calangute Beach",
        "Fort Aguada",
        "Anjuna Beach",
        "Basilica of Bom Jesus",
        "Candolim Beach"
    ],

    Rishikesh: [
        "Laxman Jhula",
        "Ram Jhula",
        "Triveni Ghat",
        "Neer Garh Waterfall",
        "Beatles Ashram",
        "Parmarth Niketan"
    ],

    Udaipur: [
        "City Palace",
        "Lake Pichola",
        "Jag Mandir",
        "Fateh Sagar Lake",
        "Saheliyon Ki Bari",
        "Bagore Ki Haveli"
    ],

    Munnar: [
        "Eravikulam National Park",
        "Mattupetty Dam",
        "Tea Museum",
        "Echo Point",
        "Top Station",
        "Attukad Waterfalls"
    ],

    Delhi: [
        "India Gate",
        "Red Fort",
        "Qutub Minar",
        "Humayun's Tomb",
        "Lotus Temple",
        "Akshardham Temple"
    ],

    Mumbai: [
        "Gateway of India",
        "Marine Drive",
        "Juhu Beach",
        "Elephanta Caves",
        "Siddhivinayak Temple",
        "Colaba Causeway"
    ]
};

// ==========================================
// DESTINATION FOOD RECOMMENDATIONS
// ==========================================

const destinationFood = {
    Munnar: {
        breakfast: [
            {
                name: "Idli with Sambar",
                description: "A traditional South Indian breakfast.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Idli+Sambar+Munnar"
            },
            {
                name: "Masala Dosa",
                description: "Crispy dosa served with chutney and sambar.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Masala+Dosa+Munnar"
            },
            {
                name: "Appam with Vegetable Stew",
                description: "Soft appam served with vegetable stew.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Appam+Vegetable+Stew+Munnar"
            }
        ],

        lunch: [
            {
                name: "Kerala Vegetarian Sadya",
                description: "A traditional Kerala meal served with rice and vegetable dishes.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Kerala+Sadya+Munnar"
            },
            {
                name: "Vegetable Meals with Rice",
                description: "A traditional vegetarian meal with rice and local vegetables.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Vegetarian+Meals+Munnar"
            },
            {
                name: "Avial with Rice",
                description: "A Kerala vegetable preparation served with rice.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Avial+Rice+Munnar"
            }
        ],

        dinner: [
            {
                name: "Appam with Vegetable Stew",
                description: "Soft appam served with a mild vegetable stew.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Appam+Vegetable+Stew+Munnar"
            },
            {
                name: "Puttu with Kadala Curry",
                description: "A traditional Kerala dish made with steamed rice flour and chickpea curry.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Puttu+Kadala+Curry+Munnar"
            },
            {
                name: "Vegetable Biryani",
                description: "Rice cooked with vegetables and aromatic spices.",
                mapUrl: "https://www.google.com/maps/search/?api=1&query=Vegetable+Biryani+Munnar"
            }
        ]
    }
};

// ==========================================
// CREATE DAILY MEAL OPTIONS
// ==========================================

const createMealOptions = (destination) => {
    const food = destinationFood[destination];

    // Destination-specific food recommendations
    if (food) {
        return {
            breakfast: food.breakfast.map(meal => ({ ...meal })),
            lunch: food.lunch.map(meal => ({ ...meal })),
            dinner: food.dinner.map(meal => ({ ...meal }))
        };
    }

    // Default recommendations for other destinations
    const query = encodeURIComponent(
        `Vegetarian restaurants in ${destination}`
    );

    const defaultMeal = {
        name: `Local Vegetarian Food in ${destination}`,
        description: `Explore vegetarian food options in ${destination}.`,
        mapUrl: `https://www.google.com/maps/search/?api=1&query=${query}`
    };

    return {
        breakfast: [{ ...defaultMeal }],
        lunch: [{ ...defaultMeal }],
        dinner: [{ ...defaultMeal }]
    };
};

// ==========================================
// TRIP PLANNER COMPONENT
// ==========================================

function TripPlanner() {
    const [searchParams] = useSearchParams();

    // --------------------------------------
    // DATE HELPER
    // --------------------------------------

    const getDateString = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const today = getDateString(new Date());

    // --------------------------------------
    // FORM STATE
    // --------------------------------------

    const [formData, setFormData] = useState({
        startLocation: "",
        destination: searchParams.get("destination") || "",
        startDate: "",
        endDate: "",
        travellers: "2",
        budget: "",
        transportMode: "Car",
        preferences: []
    });

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("success");

    const [generatedTrip, setGeneratedTrip] = useState(null);

    const [isSaving, setIsSaving] = useState(false);

    // --------------------------------------
    // OPTIONS
    // --------------------------------------

    const preferenceOptions = [
        { name: "Adventure", icon: <Mountain size={19} /> },
        { name: "Beaches", icon: <Waves size={19} /> },
        { name: "Sightseeing", icon: <Camera size={19} /> },
        { name: "Food", icon: <Utensils size={19} /> }
    ];

    const transportOptions = [
        { name: "Car", icon: <Car size={21} /> },
        { name: "Bike", icon: <Bike size={21} /> },
        { name: "Bus", icon: <Bus size={21} /> }
    ];

    // --------------------------------------
    // READ EXPLORE TEMPLATE PARAMETERS
    // --------------------------------------

    useEffect(() => {
        const destination = searchParams.get("destination");
        const duration = Number(searchParams.get("duration")) || 0;

        const travellers = searchParams.get("travellers");
        const budget = searchParams.get("budget");
        const transportMode = searchParams.get("transportMode");
        const preferencesParam = searchParams.get("preferences");

        const validTransportModes = ["Car", "Bike", "Bus"];

        const allowedPreferences = [
            "Adventure",
            "Beaches",
            "Sightseeing",
            "Food"
        ];

        const selectedPreferences = preferencesParam
            ? preferencesParam
                .split(",")
                .filter(item => allowedPreferences.includes(item))
            : [];

        const tomorrow = new Date();

        tomorrow.setDate(tomorrow.getDate() + 1);

        const suggestedEndDate = new Date(tomorrow);

        if (duration > 0 && duration <= 30) {
            suggestedEndDate.setDate(
                tomorrow.getDate() + duration - 1
            );
        }

        setFormData(previous => ({
            ...previous,

            destination: destination || previous.destination,

            travellers: travellers || previous.travellers,

            budget: budget || previous.budget,

            transportMode: validTransportModes.includes(transportMode)
                ? transportMode
                : previous.transportMode,

            preferences: selectedPreferences.length > 0
                ? selectedPreferences
                : previous.preferences,

            startDate: duration > 0
                ? getDateString(tomorrow)
                : previous.startDate,

            endDate: duration > 0
                ? getDateString(suggestedEndDate)
                : previous.endDate
        }));

        setGeneratedTrip(null);

    }, [searchParams]);

    // --------------------------------------
    // HANDLE INPUT CHANGES
    // --------------------------------------

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setMessage("");
        setGeneratedTrip(null);
    };

    // --------------------------------------
    // HANDLE PREFERENCE SELECTION
    // --------------------------------------

    const handlePreference = (preference) => {
        setFormData(previous => ({
            ...previous,

            preferences: previous.preferences.includes(preference)
                ? previous.preferences.filter(
                    item => item !== preference
                )
                : [...previous.preferences, preference]
        }));

        setMessage("");
        setGeneratedTrip(null);
    };

    // --------------------------------------
    // HANDLE TRANSPORT SELECTION
    // --------------------------------------

    const handleTransport = (transport) => {
        setFormData(previous => ({
            ...previous,
            transportMode: transport
        }));

        setMessage("");
        setGeneratedTrip(null);
    };

    // --------------------------------------
    // CALCULATE TRIP DURATION
    // --------------------------------------

    const calculateDuration = () => {
        if (!formData.startDate || !formData.endDate) {
            return 0;
        }

        const start = new Date(`${formData.startDate}T00:00:00`);
        const end = new Date(`${formData.endDate}T00:00:00`);

        return Math.round(
            (end - start) / (1000 * 60 * 60 * 24)
        ) + 1;
    };

    // --------------------------------------
    // GOOGLE MAPS PLACE URL
    // --------------------------------------

    const getPlaceUrl = (place, destination) => {
        const query = encodeURIComponent(
            `${place}, ${destination}`
        );

        return `https://www.google.com/maps/search/?api=1&query=${query}`;
    };

    // --------------------------------------
    // GOOGLE MAPS ROUTE URL
    // --------------------------------------

    const getRouteUrl = (trip = formData) => {
        const origin = encodeURIComponent(trip.startLocation);
        const destination = encodeURIComponent(trip.destination);

        const travelMode = trip.transportMode === "Bus"
            ? "transit"
            : "driving";

        return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${travelMode}`;
    };

    // --------------------------------------
    // GENERATE DAY-WISE ITINERARY
    // --------------------------------------

    const generateItinerary = (destination, duration) => {
        const places = destinationPlaces[destination] || [
            `${destination} Main Market`,
            `${destination} City Centre`,
            `${destination} Popular Attractions`,
            `${destination} Local Area`,
            `${destination} Nature Spot`,
            `${destination} Cultural Attractions`
        ];

        const preferences = formData.preferences;

        const activities = [];

        for (let day = 0; day < duration; day++) {
            const firstIndex = (day * 2) % places.length;
            const secondIndex = (day * 2 + 1) % places.length;
            const thirdIndex = (day * 2 + 2) % places.length;

            const dayPlaces = [
                places[firstIndex],
                places[secondIndex],
                places[thirdIndex]
            ];

            let theme = "Sightseeing";

            if (preferences.length > 0) {
                theme = preferences[day % preferences.length];
            }

            activities.push({
                day: day + 1,
                theme,
                places: dayPlaces,

                // NEW: Add meals to every itinerary day
                meals: createMealOptions(destination)
            });
        }

        return activities;
    };

    // --------------------------------------
    // VALIDATE FORM
    // --------------------------------------

    const validateForm = () => {
        if (!formData.startLocation.trim()) {
            return "Please enter your starting location.";
        }

        if (!formData.destination.trim()) {
            return "Please enter your destination.";
        }

        if (!formData.startDate || !formData.endDate) {
            return "Please select your travel dates.";
        }

        if (formData.startDate < today) {
            return "Start date cannot be in the past.";
        }

        if (formData.endDate < formData.startDate) {
            return "End date must be after or equal to the start date.";
        }

        const duration = calculateDuration();

        if (duration > 30 || duration < 1) {
            return "Trip duration must be between 1 and 30 days.";
        }

        const travellers = Number(formData.travellers);

        if (
            !Number.isInteger(travellers) ||
            travellers < 1 ||
            travellers > 50
        ) {
            return "Number of travellers must be between 1 and 50.";
        }

        const budget = Number(formData.budget);

        if (!Number.isFinite(budget) || budget <= 0) {
            return "Please enter a valid travel budget.";
        }

        if (!["Car", "Bike", "Bus"].includes(formData.transportMode)) {
            return "Please select a valid transport mode.";
        }

        return null;
    };

    // --------------------------------------
    // GENERATE AND SAVE TRIP
    // --------------------------------------

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log("GENERATE BUTTON CLICKED");

        setMessage("");
        setGeneratedTrip(null);

        const validationError = validateForm();

        if (validationError) {
            setMessageType("error");
            setMessage(validationError);
            return;
        }

        const token = localStorage.getItem("travelmate_token");

        if (!token) {
            setMessageType("error");
            setMessage("Please log in before creating a trip.");
            return;
        }

        try {
            setIsSaving(true);

            const duration = calculateDuration();

            const tripDetails = {
                startLocation: formData.startLocation.trim(),

                destination: formData.destination.trim(),

                startDate: formData.startDate,

                endDate: formData.endDate,

                travellers: Number(formData.travellers),

                budget: Number(formData.budget),

                transportMode: formData.transportMode,

                preferences: formData.preferences,

                duration
            };

            const itinerary = generateItinerary(
                tripDetails.destination,
                duration
            );

            // ======================================
            // BACKEND PAYLOAD
            // ======================================

            const payload = {
                startLocation: tripDetails.startLocation,

                endLocation: tripDetails.destination,

                destinations: [
                    tripDetails.destination
                ],

                startDate: tripDetails.startDate,

                endDate: tripDetails.endDate,

                travellers: tripDetails.travellers,

                budget: tripDetails.budget,

                preferences: tripDetails.preferences,

                transport: {
                    mode: tripDetails.transportMode,
                    routeUrl: getRouteUrl(tripDetails)
                },

                // NEW: Include meals in the MongoDB payload
                itinerary: itinerary.map(day => ({
                    day: day.day,
                    title: day.theme,
                    activities: day.places,
                    meals: day.meals
                }))
            };

            console.log("Sending trip payload:", payload);

            // ======================================
            // SAVE TRIP IN MONGODB
            // ======================================

            const response = await API.post("/trips", payload);

            if (!response.data.success || !response.data.trip) {
                throw new Error(
                    response.data.message || "Trip could not be saved."
                );
            }

            const savedTrip = response.data.trip;

            setGeneratedTrip({
                ...tripDetails,
                itinerary,
                savedTripId: savedTrip._id,
                isSaved: true
            });

            setMessageType("success");

            setMessage(
                "Your trip has been successfully created and saved in MongoDB!"
            );

            console.log("Saved TravelMate Trip:", savedTrip);

        } catch (error) {
            console.error(
                "Trip creation error:",
                error.response?.data || error.message
            );

            const errorMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Something went wrong while creating your trip.";

            if (error.response?.status === 401) {
                setMessage(
                    "Your login session has expired. Please log in again."
                );
            } else {
                setMessage(errorMessage);
            }

            setMessageType("error");

        } finally {
            setIsSaving(false);
        }
    };

    // --------------------------------------
    // RESET FORM
    // --------------------------------------

    const handleReset = () => {
        if (isSaving) return;

        setFormData({
            startLocation: "",
            destination: "",
            startDate: "",
            endDate: "",
            travellers: "2",
            budget: "",
            transportMode: "Car",
            preferences: []
        });

        setGeneratedTrip(null);
        setMessage("");
    };

    // --------------------------------------
    // INPUT CSS
    // --------------------------------------

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    // ======================================
    // PAGE UI
    // ======================================

    return (
        <div className="min-h-screen bg-gray-50">

            {/* HEADER */}

            <section className="bg-blue-600 px-6 py-14 text-center text-white">

                <div className="mx-auto flex max-w-3xl flex-col items-center">

                    <div className="mb-5 rounded-2xl bg-white/20 p-4">
                        <Sparkles size={35} />
                    </div>

                    <h1 className="text-4xl font-bold md:text-5xl">
                        AI Trip Planner
                    </h1>

                    <p className="mt-5 leading-7 text-blue-100">
                        Tell us about your dream journey. TravelMate will
                        help you plan a personalized travel experience.
                    </p>

                </div>

            </section>

            {/* FORM SECTION */}

            <section className="mx-auto max-w-4xl px-6 py-14">

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="rounded-3xl bg-white p-7 shadow-lg sm:p-10"
                >

                    <div className="mb-9">

                        <h2 className="text-2xl font-bold text-gray-900">
                            Plan Your Journey
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Enter your travel details below.
                        </p>

                    </div>

                    {/* LOCATIONS */}

                    <div className="mb-7 grid gap-6 md:grid-cols-2">

                        <div>

                            <label className="mb-2 block font-semibold text-gray-700">
                                Starting Location
                            </label>

                            <div className="relative">

                                <MapPin
                                    size={19}
                                    className="absolute left-4 top-3.5 text-blue-600"
                                />

                                <input
                                    type="text"
                                    name="startLocation"
                                    placeholder="e.g. Ghaziabad"
                                    value={formData.startLocation}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-11`}
                                />

                            </div>

                        </div>

                        <div>

                            <label className="mb-2 block font-semibold text-gray-700">
                                Destination
                            </label>

                            <div className="relative">

                                <MapPin
                                    size={19}
                                    className="absolute left-4 top-3.5 text-blue-600"
                                />

                                <input
                                    type="text"
                                    name="destination"
                                    placeholder="e.g. Manali"
                                    value={formData.destination}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-11`}
                                />

                            </div>

                        </div>

                    </div>

                    {/* TRAVEL DATES */}

                    <div className="mb-7 grid gap-6 md:grid-cols-2">

                        <div>

                            <label className="mb-2 block font-semibold text-gray-700">
                                Start Date
                            </label>

                            <div className="relative">

                                <CalendarDays
                                    size={19}
                                    className="absolute left-4 top-3.5 text-blue-600"
                                />

                                <input
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    min={today}
                                    className={`${inputClass} pl-11`}
                                />

                            </div>

                        </div>

                        <div>

                            <label className="mb-2 block font-semibold text-gray-700">
                                End Date
                            </label>

                            <div className="relative">

                                <CalendarDays
                                    size={19}
                                    className="absolute left-4 top-3.5 text-blue-600"
                                />

                                <input
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    min={formData.startDate || today}
                                    className={`${inputClass} pl-11`}
                                />

                            </div>

                        </div>

                    </div>

                    {/* TRAVELLERS AND BUDGET */}

                    <div className="mb-8 grid gap-6 md:grid-cols-2">

                        <div>

                            <label className="mb-2 block font-semibold text-gray-700">
                                Number of Travellers
                            </label>

                            <div className="relative">

                                <Users
                                    size={19}
                                    className="absolute left-4 top-3.5 text-blue-600"
                                />

                                <input
                                    type="number"
                                    name="travellers"
                                    min="1"
                                    max="50"
                                    value={formData.travellers}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-11`}
                                />

                            </div>

                        </div>

                        <div>

                            <label className="mb-2 block font-semibold text-gray-700">
                                Total Budget (₹)
                            </label>

                            <div className="relative">

                                <Wallet
                                    size={19}
                                    className="absolute left-4 top-3.5 text-blue-600"
                                />

                                <input
                                    type="number"
                                    name="budget"
                                    min="1"
                                    placeholder="e.g. 20000"
                                    value={formData.budget}
                                    onChange={handleChange}
                                    className={`${inputClass} pl-11`}
                                />

                            </div>

                        </div>

                    </div>

                    {/* TRANSPORT MODE */}

                    <div className="mb-9">

                        <h3 className="mb-2 font-semibold text-gray-900">
                            Select Transport Mode
                        </h3>

                        <p className="mb-5 text-sm text-gray-500">
                            Choose how you want to travel.
                        </p>

                        <div className="grid grid-cols-3 gap-4">

                            {transportOptions.map(item => (

                                <button
                                    key={item.name}
                                    type="button"
                                    onClick={() => handleTransport(item.name)}
                                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-4 font-semibold transition ${
                                        formData.transportMode === item.name
                                            ? "border-blue-600 bg-blue-50 text-blue-600"
                                            : "border-gray-200 text-gray-600 hover:border-blue-400"
                                    }`}
                                >
                                    {item.icon}
                                    {item.name}
                                </button>

                            ))}

                        </div>

                    </div>

                    {/* TRAVEL PREFERENCES */}

                    <div className="mb-9">

                        <h3 className="mb-2 font-semibold text-gray-900">
                            Travel Preferences
                        </h3>

                        <p className="mb-5 text-sm text-gray-500">
                            Select the activities you enjoy.
                        </p>

                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

                            {preferenceOptions.map(item => (

                                <button
                                    key={item.name}
                                    type="button"
                                    onClick={() => handlePreference(item.name)}
                                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-4 text-sm font-semibold transition ${
                                        formData.preferences.includes(item.name)
                                            ? "border-blue-600 bg-blue-50 text-blue-600"
                                            : "border-gray-200 text-gray-600 hover:border-blue-400"
                                    }`}
                                >
                                    {item.icon}
                                    {item.name}
                                </button>

                            ))}

                        </div>

                    </div>

                    {/* TRIP SUMMARY */}

                    {formData.destination && (

                        <div className="mb-7 rounded-2xl border border-blue-100 bg-blue-50 p-5">

                            <h3 className="mb-3 font-bold text-blue-900">
                                Your Trip Summary
                            </h3>

                            <div className="grid gap-2 text-sm text-blue-800 sm:grid-cols-2">

                                <p>
                                    <strong>Destination:</strong>{" "}
                                    {formData.destination}
                                </p>

                                <p>
                                    <strong>Duration:</strong>{" "}
                                    {calculateDuration() || "Not selected"} days
                                </p>

                                <p>
                                    <strong>Travellers:</strong>{" "}
                                    {formData.travellers}
                                </p>

                                <p>
                                    <strong>Budget:</strong>{" "}
                                    {formData.budget
                                        ? `₹${formData.budget}`
                                        : "Not selected"}
                                </p>

                                <p>
                                    <strong>Transport:</strong>{" "}
                                    {formData.transportMode}
                                </p>

                            </div>

                        </div>

                    )}

                    {/* MESSAGE */}

                    {message && (

                        <div
                            role="alert"
                            className={`mb-6 rounded-xl p-4 text-sm leading-6 ${
                                messageType === "error"
                                    ? "bg-red-50 text-red-700"
                                    : "bg-green-50 text-green-700"
                            }`}
                        >
                            {message}
                        </div>

                    )}

                    {/* FORM BUTTONS */}

                    <div className="flex flex-col gap-4 sm:flex-row">

                        <button
                            type="button"
                            onClick={handleReset}
                            disabled={isSaving}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 py-4 font-bold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-1/3"
                        >
                            <RotateCcw size={18} />
                            Reset Form
                        </button>

                        <button
                            type="submit"
                            disabled={isSaving}
                            className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-2/3"
                        >
                            <Sparkles size={20} />

                            {isSaving
                                ? "Saving Your Trip..."
                                : "Generate My Trip Plan"}

                            {!isSaving && <ArrowRight size={19} />}

                        </button>

                    </div>

                </form>

            </section>

            {/* ======================================
                GENERATED ITINERARY
            ====================================== */}

            {generatedTrip && (

                <section className="mx-auto max-w-5xl px-6 pb-16">

                    {/* SUCCESS HEADER */}

                    <div className="mb-8 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">

                        <div className="flex items-center gap-3">

                            <Sparkles size={28} />

                            <h2 className="text-3xl font-bold">
                                Your Travel Itinerary
                            </h2>

                        </div>

                        <p className="mt-3 text-blue-100">
                            Your {generatedTrip.duration}-day journey to{" "}
                            {generatedTrip.destination} is ready!
                        </p>

                        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-500/20 px-4 py-2 text-sm font-semibold text-white">
                            <span>✓</span>
                            Saved Successfully in MongoDB
                        </div>

                        <p className="mt-2 text-xs text-blue-100">
                            Trip ID: {generatedTrip.savedTripId}
                        </p>

                        <div className="mt-6 grid gap-4 sm:grid-cols-3">

                            <div className="rounded-xl bg-white/15 p-4">

                                <Users size={22} />

                                <p className="mt-2 text-sm text-blue-100">
                                    Travellers
                                </p>

                                <p className="text-xl font-bold">
                                    {generatedTrip.travellers}
                                </p>

                            </div>

                            <div className="rounded-xl bg-white/15 p-4">

                                <Wallet size={22} />

                                <p className="mt-2 text-sm text-blue-100">
                                    Total Budget
                                </p>

                                <p className="text-xl font-bold">
                                    ₹{generatedTrip.budget.toLocaleString("en-IN")}
                                </p>

                            </div>

                            <div className="rounded-xl bg-white/15 p-4">

                                <Navigation size={22} />

                                <p className="mt-2 text-sm text-blue-100">
                                    Transport
                                </p>

                                <p className="text-xl font-bold">
                                    {generatedTrip.transportMode}
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* TRAVEL ROUTE */}

                    <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                        <div className="flex items-center gap-3">

                            <Map className="text-blue-600" size={25} />

                            <h3 className="text-xl font-bold text-gray-900">
                                Your Travel Route
                            </h3>

                        </div>

                        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">

                            <div className="flex-1 rounded-xl bg-gray-50 p-4">

                                <p className="text-sm text-gray-500">
                                    Starting Location
                                </p>

                                <p className="mt-1 font-bold">
                                    {generatedTrip.startLocation}
                                </p>

                            </div>

                            <ArrowRight className="hidden text-blue-600 sm:block" />

                            <div className="flex-1 rounded-xl bg-gray-50 p-4">

                                <p className="text-sm text-gray-500">
                                    Destination
                                </p>

                                <p className="mt-1 font-bold">
                                    {generatedTrip.destination}
                                </p>

                            </div>

                        </div>

                        <a
                            href={getRouteUrl(generatedTrip)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            <Navigation size={18} />
                            View Route on Google Maps
                        </a>

                    </div>

                    {/* DAY-WISE PLAN */}

                    <div className="mb-8">

                        <h3 className="mb-5 text-2xl font-bold text-gray-900">
                            Day-wise Travel Plan
                        </h3>

                        <div className="space-y-5">

                            {generatedTrip.itinerary.map(day => (

                                <div
                                    key={day.day}
                                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                                >

                                    <div className="flex items-center justify-between bg-blue-50 p-5">

                                        <div>

                                            <h4 className="text-xl font-bold text-blue-900">
                                                Day {day.day}
                                            </h4>

                                            <p className="mt-1 text-sm text-blue-700">
                                                {day.theme} Experience
                                            </p>

                                        </div>

                                        <CalendarDays
                                            className="text-blue-600"
                                            size={25}
                                        />

                                    </div>

                                    <div className="space-y-4 p-5">

                                        {day.places.map((place, index) => (

                                            <div
                                                key={`${day.day}-${place}`}
                                                className="flex items-center gap-4"
                                            >

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                                    {index + 1}
                                                </div>

                                                <div className="flex-1">

                                                    <h5 className="font-semibold text-gray-900">
                                                        {place}
                                                    </h5>

                                                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">

                                                        <Clock size={14} />

                                                        {index === 0
                                                            ? "Morning"
                                                            : index === 1
                                                                ? "Afternoon"
                                                                : "Evening"}

                                                    </p>

                                                </div>

                                                <a
                                                    href={getPlaceUrl(
                                                        place,
                                                        generatedTrip.destination
                                                    )}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="rounded-lg border border-blue-200 p-2 text-blue-600 hover:bg-blue-50"
                                                    aria-label={`View ${place} on Google Maps`}
                                                >
                                                    <MapPin size={19} />
                                                </a>

                                            </div>

                                        ))}

                                    </div>

                                    {/* DAILY MEALS */}

                                    <div className="border-t border-gray-100 bg-gray-50 p-5">

                                        <div className="mb-4 flex items-center gap-2">

                                            <Utensils
                                                size={21}
                                                className="text-green-600"
                                            />

                                            <h5 className="text-lg font-bold text-gray-900">
                                                Daily Food Recommendations
                                            </h5>

                                        </div>

                                        <div className="grid gap-4 md:grid-cols-3">

                                            {[
                                                {
                                                    title: "Breakfast",
                                                    items: day.meals.breakfast
                                                },
                                                {
                                                    title: "Lunch",
                                                    items: day.meals.lunch
                                                },
                                                {
                                                    title: "Dinner",
                                                    items: day.meals.dinner
                                                }
                                            ].map(section => (

                                                <div
                                                    key={section.title}
                                                    className="rounded-xl border border-gray-200 bg-white p-4"
                                                >

                                                    <h6 className="mb-3 font-bold text-green-700">
                                                        {section.title}
                                                    </h6>

                                                    <div className="space-y-3">

                                                        {section.items.map((meal, index) => (

                                                            <div
                                                                key={`${section.title}-${index}`}
                                                                className="border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                                                            >

                                                                <p className="font-semibold text-gray-800">
                                                                    {meal.name}
                                                                </p>

                                                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                                                    {meal.description}
                                                                </p>

                                                                <a
                                                                    href={meal.mapUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                                                                >
                                                                    <MapPin size={13} />
                                                                    Find on Google Maps
                                                                </a>

                                                            </div>

                                                        ))}

                                                    </div>

                                                </div>

                                            ))}

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* FOOD RECOMMENDATIONS */}

                    <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                        <div className="flex items-center gap-3">

                            <Utensils
                                size={25}
                                className="text-blue-600"
                            />

                            <h3 className="text-xl font-bold text-gray-900">
                                Explore Local Food
                            </h3>

                        </div>

                        <p className="mt-3 leading-7 text-gray-600">

                            Explore local restaurants and food options in{" "}
                            {generatedTrip.destination}.

                            {generatedTrip.preferences.includes("Food")
                                ? " Food exploration is one of your selected travel preferences."
                                : " You can explore local cuisine during your trip."}

                        </p>

                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                `Vegetarian restaurants in ${generatedTrip.destination}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
                        >
                            <Utensils size={18} />
                            Find Vegetarian Restaurants
                        </a>

                    </div>

                    {/* NOTE */}

                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">

                        <strong>Note:</strong> Meal suggestions are food ideas
                        and Google Maps search links, not verified restaurant
                        listings or restaurant bookings. Check opening hours,
                        travel conditions and local transport availability
                        before visiting. TravelMate does not book transport.

                    </div>

                </section>

            )}

        </div>
    );
}

export default TripPlanner;