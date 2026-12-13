import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  ArrowRight,
  Compass,
  Sparkles,
  Globe2,
  Mountain,
  Waves,
  Camera,
  Trees,
  Landmark,
  Sun,
  MessageCircle,
} from "lucide-react";

const destinations = [
  {
    name: "Manali",
    state: "Himachal Pradesh",
    slug: "manali",
    duration: "4–5 Days",
    category: "Mountains",
    icon: Mountain,
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900",
    description:
      "Explore beautiful mountains, snow-covered valleys and peaceful surroundings.",
  },
  {
    name: "Shimla",
    state: "Himachal Pradesh",
    slug: "shimla",
    duration: "3–4 Days",
    category: "Hill Station",
    icon: Trees,
    image:
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=900",
    description:
      "Enjoy scenic hills, colonial architecture and pleasant weather.",
  },
  {
    name: "Goa",
    state: "Goa",
    slug: "goa",
    duration: "4–5 Days",
    category: "Beaches",
    icon: Waves,
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
    description:
      "Discover beautiful beaches, water activities and vibrant local culture.",
  },
  {
    name: "Jaipur",
    state: "Rajasthan",
    slug: "jaipur",
    duration: "2–3 Days",
    category: "Heritage",
    icon: Landmark,
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900",
    description:
      "Experience royal palaces, historic forts and colourful markets.",
  },
  {
    name: "Agra",
    state: "Uttar Pradesh",
    slug: "agra",
    duration: "1–2 Days",
    category: "Historical",
    icon: Camera,
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900",
    description:
      "Visit the iconic Taj Mahal and explore India's rich history.",
  },
  {
    name: "Rishikesh",
    state: "Uttarakhand",
    slug: "rishikesh",
    duration: "2–3 Days",
    category: "Adventure",
    icon: Sun,
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=900",
    description:
      "Enjoy river rafting, yoga, nature and beautiful mountain views.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-indigo-950 via-indigo-800 to-purple-800 px-6 py-24 text-white">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              Your Smart Travel Companion
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
              Explore More.
              <br />
              Travel Smarter.
              <br />
              <span className="text-purple-300">
                Create Memories.
              </span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-8 text-indigo-100">
              Discover amazing destinations, get personalized travel
              suggestions and organize your journeys with TravelMate.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#destinations"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-500"
              >
                Explore Destinations
                <Compass size={18} />
              </a>

              <Link
                to="/ai-assistant"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-500"
              >
                Ask AI Assistant
                <MessageCircle size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"
              alt="Beautiful mountain destination"
              className="h-80 w-full rounded-3xl object-cover shadow-2xl md:h-[440px]"
            />

            <div className="absolute -bottom-6 left-4 rounded-2xl bg-white p-4 text-slate-800 shadow-xl md:left-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
                  <Globe2 size={25} />
                </div>

                <div>
                  <p className="font-bold">
                    Discover the World
                  </p>
                  <p className="text-sm text-slate-500">
                    Your next journey starts here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Travel Assistant Feature */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="mb-2 font-semibold text-indigo-600">
            TRAVELMATE FEATURE
          </p>

          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Meet Your AI Travel Assistant
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Your personal text-based travel assistant is ready to help
            you discover destinations and plan better journeys.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-3xl border border-indigo-100 bg-white p-8 shadow-lg md:p-10">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
              <MessageCircle size={38} />
            </div>

            <div className="flex-1">
              <h3 className="mb-3 text-2xl font-bold text-slate-900">
                AI Travel Assistant
              </h3>

              <p className="leading-7 text-slate-600">
                Ask questions about tourist attractions, travel itineraries,
                approximate budgets, routes, local food and travel tips.
                Get helpful suggestions through a simple text conversation.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center sm:justify-start">
            <Link
              to="/ai-assistant"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-indigo-700"
            >
              Chat with AI Assistant
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Destination Templates */}
      <section
        id="destinations"
        className="bg-white px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-2 font-semibold text-indigo-600">
              DESTINATION COLLECTION
            </p>

            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Explore Popular Destinations
            </h2>

            <p className="mt-4 max-w-2xl text-slate-600">
              Find your next destination and explore its famous attractions,
              activities, local food and travel tips.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => {
              const Icon = destination.icon;

              return (
                <article
                  key={destination.slug}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-indigo-700 shadow">
                      {destination.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">
                          {destination.name}
                        </h3>

                        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                          <MapPin size={15} />
                          {destination.state}
                        </p>
                      </div>

                      <div className="rounded-xl bg-indigo-50 p-3 text-indigo-700">
                        <Icon size={25} />
                      </div>
                    </div>

                    <p className="mb-5 min-h-14 leading-6 text-slate-600">
                      {destination.description}
                    </p>

                    <div className="mb-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
                      <span>Suggested Duration</span>

                      <span className="font-semibold text-slate-800">
                        {destination.duration}
                      </span>
                    </div>

                    <Link
                      to={`/destination/${destination.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
                    >
                      Explore Destination
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Assistant Call to Action */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 to-purple-800 px-8 py-14 text-white shadow-xl md:px-16">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex rounded-full bg-white/10 p-3">
                <Sparkles size={25} />
              </div>

              <h2 className="mb-5 text-3xl font-bold md:text-4xl">
                Plan Your Journey with AI!
              </h2>

              <p className="mb-8 max-w-xl leading-8 text-indigo-100">
                Need travel suggestions? Ask our AI Travel Assistant about
                destinations, tourist attractions, itineraries, budgets
                and more.
              </p>

              <Link
                to="/ai-assistant"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-indigo-500"
              >
                Start a Conversation
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
                alt="Travel road through beautiful landscape"
                className="h-72 w-full rounded-2xl object-cover shadow-2xl md:h-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-indigo-50 px-6 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Ready for Your Next Adventure?
          </h2>

          <p className="mx-auto mb-8 mt-4 max-w-2xl leading-7 text-slate-600">
            Start exploring new places and create unforgettable travel
            experiences with TravelMate.
          </p>

          <Link
            to="/ai-assistant"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 font-bold text-white shadow-lg transition hover:bg-indigo-700"
          >
            Ask TravelMate AI
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;