import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
    MapPin,
    Clock,
    CalendarDays,
    Camera,
    Mountain,
    Utensils,
    Lightbulb,
    ArrowLeft,
    ArrowRight,
    Compass
} from "lucide-react";

const destinations = {
    manali: {
        name: "Manali",
        state: "Himachal Pradesh, India",
        category: "Mountain Destination",
        duration: "4–5 Days",
        bestTime: "March to June and October to February",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1400",
        description:
            "Manali is a beautiful hill station in Himachal Pradesh, famous for its snow-covered mountains, scenic valleys, adventure activities and peaceful atmosphere.",
        places: [
            {
                name: "Solang Valley",
                description: "Famous for paragliding, skiing and beautiful mountain views.",
                image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
            },
            {
                name: "Hadimba Temple",
                description: "An ancient wooden temple surrounded by beautiful cedar forests.",
                image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800"
            },
            {
                name: "Old Manali",
                description: "A peaceful area with cafes, local shops and mountain views.",
                image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800"
            },
            {
                name: "Atal Tunnel",
                description: "A famous engineering attraction surrounded by Himalayan scenery.",
                image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800"
            }
        ],
        activities: [
            "Paragliding",
            "River rafting",
            "Mountain trekking",
            "Snow activities",
            "Shopping",
            "Photography"
        ],
        food: [
            "Siddu",
            "Dham",
            "Trout Fish",
            "Babru",
            "Madra"
        ],
        tips: [
            "Carry warm clothes, even during summer.",
            "Check weather conditions before mountain travel.",
            "Keep some cash for local shops.",
            "Book accommodation in advance during peak season."
        ]
    },

    goa: {
        name: "Goa",
        state: "India",
        category: "Beach Destination",
        duration: "3–5 Days",
        bestTime: "November to February",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1400",
        description:
            "Goa is famous for its beautiful beaches, Portuguese architecture, nightlife, water sports and delicious coastal food.",
        places: [
            {
                name: "Baga Beach",
                description: "A popular beach known for water sports, restaurants and nightlife.",
                image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
            },
            {
                name: "Calangute Beach",
                description: "A lively beach with beautiful sea views and local markets.",
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
            },
            {
                name: "Fort Aguada",
                description: "A historic Portuguese fort overlooking the Arabian Sea.",
                image: "https://images.unsplash.com/photo-1590050752117-23a9d7fc4c8d?w=800"
            },
            {
                name: "Dudhsagar Falls",
                description: "A spectacular waterfall surrounded by green forests.",
                image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800"
            }
        ],
        activities: [
            "Scuba diving",
            "Parasailing",
            "Beach activities",
            "Cruise rides",
            "Shopping",
            "Photography"
        ],
        food: [
            "Goan Fish Curry",
            "Bebinca",
            "Prawn Balchao",
            "Xacuti",
            "Vindaloo"
        ],
        tips: [
            "Carry sunscreen and comfortable beachwear.",
            "Follow local beach safety instructions.",
            "Use licensed transport services.",
            "Avoid swimming in restricted areas."
        ]
    },

    jaipur: {
        name: "Jaipur",
        state: "Rajasthan, India",
        category: "Historical Destination",
        duration: "2–4 Days",
        bestTime: "October to March",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1400",
        description:
            "Jaipur, known as the Pink City, is famous for royal palaces, historic forts, colourful markets and traditional Rajasthani culture.",
        places: [
            {
                name: "Hawa Mahal",
                description: "A famous palace known for its beautiful pink architectural design.",
                image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800"
            },
            {
                name: "Amber Fort",
                description: "A magnificent hilltop fort with impressive architecture.",
                image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=800"
            },
            {
                name: "City Palace",
                description: "A historic royal residence with museums and courtyards.",
                image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=800"
            },
            {
                name: "Jantar Mantar",
                description: "A historic astronomical observation site.",
                image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800"
            }
        ],
        activities: [
            "Heritage sightseeing",
            "Local market shopping",
            "Photography",
            "Cultural experiences",
            "Food exploration"
        ],
        food: [
            "Dal Baati Churma",
            "Ghewar",
            "Pyaaz Kachori",
            "Laal Maas",
            "Gatte Ki Sabzi"
        ],
        tips: [
            "Start sightseeing early to avoid afternoon heat.",
            "Wear comfortable walking shoes.",
            "Explore local markets for handicrafts.",
            "Check monument timings before visiting."
        ]
    },

    shimla: {
        name: "Shimla",
        state: "Himachal Pradesh, India",
        category: "Mountain Destination",
        duration: "3–4 Days",
        bestTime: "March to June and December to January",
        image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=1400",
        description:
            "Shimla is a beautiful Himalayan hill station known for its colonial architecture, scenic mountains, pleasant weather and Mall Road.",
        places: [
            {
                name: "Mall Road",
                description: "A popular shopping and walking area in the heart of Shimla.",
                image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800"
            },
            {
                name: "The Ridge",
                description: "An open area offering beautiful views of the surrounding mountains.",
                image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
            },
            {
                name: "Kufri",
                description: "A scenic destination known for snow activities and mountain views.",
                image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800"
            },
            {
                name: "Jakhu Temple",
                description: "A hilltop temple offering panoramic views of Shimla.",
                image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800"
            }
        ],
        activities: [
            "Mountain sightseeing",
            "Toy train journey",
            "Shopping",
            "Nature walks",
            "Photography"
        ],
        food: [
            "Chana Madra",
            "Siddu",
            "Babru",
            "Dham",
            "Chha Gosht"
        ],
        tips: [
            "Carry warm clothes.",
            "Wear comfortable shoes for walking.",
            "Check road conditions during winter.",
            "Plan extra time for mountain traffic."
        ]
    },

    rishikesh: {
        name: "Rishikesh",
        state: "Uttarakhand, India",
        category: "Adventure Destination",
        duration: "2–4 Days",
        bestTime: "September to November and February to May",
        image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1400",
        description:
            "Rishikesh is a beautiful destination beside the River Ganga, famous for yoga, spirituality, river rafting and Himalayan scenery.",
        places: [
            {
                name: "Laxman Jhula Area",
                description: "A famous riverside area with temples and scenic surroundings.",
                image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800"
            },
            {
                name: "Triveni Ghat",
                description: "A popular place to experience the evening Ganga Aarti.",
                image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800"
            },
            {
                name: "Neer Garh Waterfall",
                description: "A beautiful waterfall surrounded by natural greenery.",
                image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800"
            },
            {
                name: "Beatles Ashram",
                description: "A peaceful and artistic historical site surrounded by forest.",
                image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800"
            }
        ],
        activities: [
            "River rafting",
            "Yoga and meditation",
            "Camping",
            "Bungee jumping",
            "Nature walks"
        ],
        food: [
            "Aloo Puri",
            "Kachori",
            "Local Thali",
            "Masala Chai",
            "Traditional Sweets"
        ],
        tips: [
            "Follow river rafting safety instructions.",
            "Respect local religious customs.",
            "Keep the river and surroundings clean.",
            "Check activity availability before travelling."
        ]
    },

    agra: {
        name: "Agra",
        state: "Uttar Pradesh, India",
        category: "Historical Destination",
        duration: "1–2 Days",
        bestTime: "October to March",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1400",
        description:
            "Agra is a historic city famous for the Taj Mahal, Mughal architecture, beautiful monuments and traditional Mughlai food.",
        places: [
            {
                name: "Taj Mahal",
                description: "A world-famous marble monument and UNESCO World Heritage Site.",
                image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800"
            },
            {
                name: "Agra Fort",
                description: "A historic Mughal fort with impressive architecture.",
                image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800"
            },
            {
                name: "Mehtab Bagh",
                description: "A garden offering beautiful views of the Taj Mahal.",
                image: "https://images.unsplash.com/photo-1592639296346-560c37a0f711?w=800"
            },
            {
                name: "Fatehpur Sikri",
                description: "A historic Mughal city with remarkable monuments.",
                image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800"
            }
        ],
        activities: [
            "Historical sightseeing",
            "Photography",
            "Heritage walks",
            "Local shopping",
            "Food exploration"
        ],
        food: [
            "Petha",
            "Bedai",
            "Mughlai Paratha",
            "Dalmoth",
            "Mughlai Cuisine"
        ],
        tips: [
            "Visit the Taj Mahal early in the morning.",
            "Check monument opening days.",
            "Carry water and comfortable footwear.",
            "Use authorised guides when required."
        ]
    }
};

function DestinationDetails() {
    const { destinationName } = useParams();

    const destination = useMemo(() => {
        return destinations[destinationName?.toLowerCase()];
    }, [destinationName]);

    if (!destination) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
                <Compass size={60} className="text-blue-600 mb-4" />

                <h1 className="text-3xl font-bold text-gray-800">
                    Destination Not Found
                </h1>

                <p className="text-gray-500 mt-3">
                    We could not find information about this destination.
                </p>

                <Link
                    to="/"
                    className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
                >
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen">

            {/* HERO SECTION */}

            <section
                className="relative min-h-[480px] flex items-center bg-cover bg-center"
                style={{
                    backgroundImage: `url(${destination.image})`
                }}
            >
                <div className="absolute inset-0 bg-black/55"></div>

                <div className="relative max-w-7xl mx-auto w-full px-6 py-24 text-white">

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 mb-10 text-white hover:text-blue-300"
                    >
                        <ArrowLeft size={20} />
                        Back to Home
                    </Link>

                    <p className="uppercase tracking-widest text-blue-200 font-semibold">
                        {destination.category}
                    </p>

                    <h1 className="text-5xl md:text-7xl font-bold mt-4">
                        Explore {destination.name}
                    </h1>

                    <p className="flex items-center gap-2 mt-5 text-lg">
                        <MapPin size={20} />
                        {destination.state}
                    </p>

                    <p className="max-w-2xl mt-6 text-gray-200 text-lg leading-8">
                        {destination.description}
                    </p>

                    <div className="flex flex-wrap gap-6 mt-8">

                        <div className="flex items-center gap-2">
                            <Clock size={20} />
                            {destination.duration}
                        </div>

                        <div className="flex items-center gap-2">
                            <CalendarDays size={20} />
                            {destination.bestTime}
                        </div>

                    </div>

                </div>
            </section>


            {/* TOURIST PLACES */}

            <section className="max-w-7xl mx-auto px-6 py-16">

                <div className="mb-10">
                    <p className="text-blue-600 font-semibold uppercase tracking-wider">
                        Discover Attractions
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                        Tourist Places to Visit
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Discover popular attractions in {destination.name}.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

                    {destination.places.map((place, index) => (

                        <div
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
                        >

                            <img
                                src={place.image}
                                alt={place.name}
                                className="w-full h-52 object-cover"
                            />

                            <div className="p-5">

                                <h3 className="text-xl font-bold text-gray-900">
                                    {place.name}
                                </h3>

                                <p className="text-gray-500 mt-3 text-sm leading-6">
                                    {place.description}
                                </p>

                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                        place.name + " " + destination.name
                                    )}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 mt-5 text-blue-600 font-semibold hover:text-blue-800"
                                >
                                    View Location
                                    <ArrowRight size={17} />
                                </a>

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* ACTIVITIES AND FOOD */}

            <section className="bg-white py-16">

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

                    <div>

                        <div className="flex items-center gap-3 mb-7">
                            <Mountain className="text-blue-600" size={30} />

                            <h2 className="text-3xl font-bold text-gray-900">
                                Things to Do
                            </h2>
                        </div>

                        <div className="grid grid-cols-2 gap-4">

                            {destination.activities.map((activity, index) => (

                                <div
                                    key={index}
                                    className="bg-blue-50 rounded-xl p-5 text-gray-700 font-medium flex items-center gap-2"
                                >
                                    <Camera size={18} className="text-blue-600" />
                                    {activity}
                                </div>

                            ))}

                        </div>

                    </div>


                    <div>

                        <div className="flex items-center gap-3 mb-7">
                            <Utensils className="text-orange-500" size={30} />

                            <h2 className="text-3xl font-bold text-gray-900">
                                Famous Local Food
                            </h2>
                        </div>

                        <div className="grid grid-cols-2 gap-4">

                            {destination.food.map((food, index) => (

                                <div
                                    key={index}
                                    className="bg-orange-50 rounded-xl p-5 text-gray-700 font-medium"
                                >
                                    🍽️ {food}
                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>


            {/* TRAVEL TIPS */}

            <section className="max-w-7xl mx-auto px-6 py-16">

                <div className="flex items-center gap-3 mb-8">
                    <Lightbulb className="text-yellow-500" size={30} />

                    <h2 className="text-3xl font-bold text-gray-900">
                        Travel Tips
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    {destination.tips.map((tip, index) => (

                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                        >
                            <span className="text-blue-600 font-bold text-xl">
                                0{index + 1}
                            </span>

                            <p className="text-gray-600 mt-4 leading-7">
                                {tip}
                            </p>

                        </div>

                    ))}

                </div>

            </section>


            {/* MAP SECTION */}

            <section className="bg-blue-50 py-16">

                <div className="max-w-7xl mx-auto px-6">

                    <h2 className="text-3xl font-bold text-gray-900">
                        Explore {destination.name} on Map
                    </h2>

                    <p className="text-gray-600 mt-3 mb-8">
                        Find attractions and explore nearby locations.
                    </p>

                    <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">

                        <iframe
                            title={`${destination.name} Map`}
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(
                                destination.name + ", " + destination.state
                            )}&output=embed`}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>

                    </div>

                </div>

            </section>


            {/* TRIP PLANNER CTA */}

            <section className="max-w-7xl mx-auto px-6 py-20">

                <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-3xl p-10 md:p-16 text-center text-white">

                    <h2 className="text-3xl md:text-4xl font-bold">
                        Ready to Explore {destination.name}?
                    </h2>

                    <p className="mt-4 text-blue-100 max-w-2xl mx-auto">
                        Create your personalised travel itinerary using TravelMate's Trip Planner.
                    </p>

                    <Link
                        to={`/trip-planner?destination=${encodeURIComponent(destination.name)}`}
                        className="inline-flex items-center gap-3 mt-8 bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition"
                    >
                        Plan Your Trip
                        <ArrowRight size={20} />
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default DestinationDetails;