import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    MapPin,
    Compass,
    ArrowRight,
    Mountain,
    Waves,
    Building2,
    Heart,
    Backpack,
    Trees,
    Clock,
    Wallet,
    Users,
    Car,
    Bike,
    Bus,
    Sparkles
} from "lucide-react";

const destinations = [
    {
        id: 1,
        name: "Manali",
        location: "Himachal Pradesh, India",
        category: "Mountains",
        budget: "₹8,000 - ₹15,000",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
    },
    {
        id: 2,
        name: "Goa",
        location: "India",
        category: "Beaches",
        budget: "₹7,000 - ₹14,000",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
    },
    {
        id: 3,
        name: "Jaipur",
        location: "Rajasthan, India",
        category: "Cities",
        budget: "₹5,000 - ₹10,000",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800"
    },
    {
        id: 4,
        name: "Bali",
        location: "Indonesia",
        category: "Beaches",
        budget: "₹25,000 - ₹40,000",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800"
    },
    {
        id: 5,
        name: "Shimla",
        location: "Himachal Pradesh, India",
        category: "Mountains",
        budget: "₹6,000 - ₹12,000",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
    },
    {
        id: 6,
        name: "Dubai",
        location: "United Arab Emirates",
        category: "Cities",
        budget: "₹30,000 - ₹50,000",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"
    }
];

const categories = [
    { name: "All", icon: <Compass size={18} /> },
    { name: "Mountains", icon: <Mountain size={18} /> },
    { name: "Beaches", icon: <Waves size={18} /> },
    { name: "Cities", icon: <Building2 size={18} /> }
];

// READY-MADE TRIP TEMPLATES
const tripTemplates = [
    {
        id: 1,
        name: "Mountain Adventure",
        destination: "Manali",
        duration: 4,
        travellers: 2,
        budget: 16000,
        preferences: ["Adventure", "Sightseeing"],
        transportMode: "Car",
        category: "Adventure",
        description: "Explore beautiful mountains, valleys and adventure activities.",
        icon: <Mountain size={30} />,
        color: "bg-blue-100 text-blue-700",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
    },
    {
        id: 2,
        name: "Beach Vacation",
        destination: "Goa",
        duration: 3,
        travellers: 2,
        budget: 14000,
        preferences: ["Beaches", "Food"],
        transportMode: "Car",
        category: "Relaxation",
        description: "Enjoy beaches, sunsets and delicious local food.",
        icon: <Waves size={30} />,
        color: "bg-cyan-100 text-cyan-700",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
    },
    {
        id: 3,
        name: "Historical Tour",
        destination: "Jaipur",
        duration: 2,
        travellers: 2,
        budget: 10000,
        preferences: ["Sightseeing", "Food"],
        transportMode: "Bus",
        category: "Culture",
        description: "Discover forts, palaces and traditional culture.",
        icon: <Building2 size={30} />,
        color: "bg-orange-100 text-orange-700",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800"
    },
    {
        id: 4,
        name: "Romantic Getaway",
        destination: "Udaipur",
        duration: 3,
        travellers: 2,
        budget: 20000,
        preferences: ["Sightseeing", "Food"],
        transportMode: "Car",
        category: "Romantic",
        description: "Enjoy peaceful lakes, beautiful views and special moments.",
        icon: <Heart size={30} />,
        color: "bg-pink-100 text-pink-700",
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=800"
    },
    {
        id: 5,
        name: "Budget Trip",
        destination: "Rishikesh",
        duration: 2,
        travellers: 2,
        budget: 6000,
        preferences: ["Adventure", "Sightseeing"],
        transportMode: "Bus",
        category: "Budget",
        description: "Enjoy an affordable trip with adventure and sightseeing.",
        icon: <Backpack size={30} />,
        color: "bg-green-100 text-green-700",
        image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800"
    },
    {
        id: 6,
        name: "Nature Escape",
        destination: "Munnar",
        duration: 3,
        travellers: 2,
        budget: 12000,
        preferences: ["Adventure", "Sightseeing"],
        transportMode: "Bike",
        category: "Nature",
        description: "Relax among green hills, tea gardens and waterfalls.",
        icon: <Trees size={30} />,
        color: "bg-emerald-100 text-emerald-700",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800"
    }
];

// Creates the Trip Planner URL with template information
const createTemplateUrl = (template) => {
    const params = new URLSearchParams();

    params.set("destination", template.destination);
    params.set("duration", template.duration);
    params.set("travellers", template.travellers);
    params.set("budget", template.budget);
    params.set("transportMode", template.transportMode);
    params.set("preferences", template.preferences.join(","));

    return `/trip-planner?${params.toString()}`;
};

// Creates a URL for an individual destination
const createDestinationUrl = (destination) => {
    const params = new URLSearchParams();
    params.set("destination", destination.name);

    return `/trip-planner?${params.toString()}`;
};

function Explore() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredDestinations = useMemo(() => {
        return destinations.filter((destination) => {
            const matchesSearch =
                destination.name.toLowerCase().includes(search.toLowerCase()) ||
                destination.location.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || destination.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [search, category]);

    return (
        <div className="min-h-screen bg-gray-50">

            {/* HEADER */}
            <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-16 text-center text-white">

                <p className="mb-3 font-semibold tracking-wider text-blue-100">
                    DISCOVER THE WORLD
                </p>

                <h1 className="text-4xl font-bold md:text-5xl">
                    Explore Amazing Destinations
                </h1>

                <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
                    Discover beautiful places, explore new cultures and
                    find inspiration for your next adventure.
                </p>

            </section>

            {/* SEARCH */}
            <section className="relative z-10 mx-auto -mt-8 max-w-3xl px-6">

                <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lg">

                    <Search className="text-blue-600" size={22} />

                    <input
                        type="text"
                        placeholder="Search destinations or locations..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-transparent text-gray-800 outline-none"
                    />

                </div>

            </section>

            {/* READY-MADE TRIP TEMPLATES */}
            <section className="mx-auto max-w-7xl px-6 pt-16">

                <div className="mb-8">

                    <div className="mb-3 flex items-center gap-2 text-blue-600">
                        <Sparkles size={20} />
                        <span className="font-bold tracking-wide">
                            QUICK TRIP IDEAS
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900">
                        Ready-Made Trip Templates
                    </h2>

                    <p className="mt-3 max-w-2xl text-gray-500">
                        Choose a travel style and get a pre-filled trip plan.
                        You can edit every detail before generating your itinerary.
                    </p>

                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                    {tripTemplates.map((template) => (

                        <div
                            key={template.id}
                            className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >

                            {/* TEMPLATE IMAGE */}
                            <div className="relative h-48 overflow-hidden">

                                <img
                                    src={template.image}
                                    alt={template.name}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                />

                                <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2 text-xs font-bold text-blue-600">
                                    {template.category}
                                </span>

                            </div>

                            {/* TEMPLATE DETAILS */}
                            <div className="p-6">

                                <div className="mb-4 flex items-center justify-between">

                                    <div className={`rounded-xl p-3 ${template.color}`}>
                                        {template.icon}
                                    </div>

                                    <span className="text-sm font-semibold text-gray-500">
                                        {template.destination}
                                    </span>

                                </div>

                                <h3 className="text-xl font-bold text-gray-900">
                                    {template.name}
                                </h3>

                                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                                    {template.description}
                                </p>

                                {/* TEMPLATE INFORMATION */}
                                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5">

                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Clock size={17} className="text-blue-600" />
                                        {template.duration} Days
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Users size={17} className="text-blue-600" />
                                        {template.travellers} Travellers
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Wallet size={17} className="text-blue-600" />
                                        ₹{template.budget.toLocaleString("en-IN")}
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        {template.transportMode === "Car" && <Car size={17} className="text-blue-600" />}
                                        {template.transportMode === "Bike" && <Bike size={17} className="text-blue-600" />}
                                        {template.transportMode === "Bus" && <Bus size={17} className="text-blue-600" />}
                                        {template.transportMode}
                                    </div>

                                </div>

                                {/* PREFERENCES */}
                                <div className="mt-4 flex flex-wrap gap-2">

                                    {template.preferences.map((preference) => (

                                        <span
                                            key={preference}
                                            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                                        >
                                            {preference}
                                        </span>

                                    ))}

                                </div>

                                {/* USE TEMPLATE BUTTON */}
                                <Link
                                    to={createTemplateUrl(template)}
                                    className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                                >
                                    Use This Template
                                    <ArrowRight size={18} />
                                </Link>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* DESTINATIONS */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                {/* CATEGORY FILTERS */}
                <div className="mb-10">

                    <h2 className="mb-5 text-2xl font-bold text-gray-900">
                        Explore by Category
                    </h2>

                    <div className="flex flex-wrap gap-3">

                        {categories.map((item) => (

                            <button
                                key={item.name}
                                onClick={() => setCategory(item.name)}
                                className={`flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition ${
                                    category === item.name
                                        ? "bg-blue-600 text-white"
                                        : "bg-white text-gray-600 shadow-sm hover:bg-blue-50"
                                }`}
                            >
                                {item.icon}
                                {item.name}
                            </button>

                        ))}

                    </div>

                </div>

                {/* DESTINATION COUNT */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">

                    <h2 className="text-2xl font-bold text-gray-900">
                        Popular Destinations
                    </h2>

                    <p className="text-sm text-gray-500">
                        {filteredDestinations.length} destinations found
                    </p>

                </div>

                {/* DESTINATION CARDS */}
                {filteredDestinations.length > 0 ? (

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

                        {filteredDestinations.map((destination) => (

                            <div
                                key={destination.id}
                                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                            >

                                <div className="relative h-60 overflow-hidden">

                                    <img
                                        src={destination.image}
                                        alt={destination.name}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2 text-xs font-bold text-blue-600">
                                        {destination.category}
                                    </span>

                                </div>

                                <div className="p-6">

                                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                                        <MapPin size={16} className="text-blue-600" />
                                        {destination.location}
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {destination.name}
                                    </h3>

                                    <div className="mt-5 border-t border-gray-100 pt-5">

                                        <p className="text-xs text-gray-500">
                                            Estimated trip budget
                                        </p>

                                        <p className="mt-1 font-bold text-gray-900">
                                            {destination.budget}
                                        </p>

                                    </div>

                                    <Link
                                        to={createDestinationUrl(destination)}
                                        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                                    >
                                        Plan a Trip
                                        <ArrowRight size={18} />
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

                        <Compass size={45} className="mx-auto mb-4 text-gray-400" />

                        <h3 className="text-xl font-bold text-gray-900">
                            No destinations found
                        </h3>

                        <p className="mt-3 text-gray-500">
                            Try another destination or category.
                        </p>

                        <button
                            onClick={() => {
                                setSearch("");
                                setCategory("All");
                            }}
                            className="mt-5 font-semibold text-blue-600 hover:underline"
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </section>

        </div>
    );
}

export default Explore;