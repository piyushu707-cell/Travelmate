import { useState } from "react";
import API from "../services/api";
import { Cloud, Droplets, Wind, ThermometerSun, Search } from "lucide-react";

function Weather() {
    const [city, setCity] = useState("Manali");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchWeather = async (e) => {
        e.preventDefault();

        if (!city.trim()) {
            setError("Please enter a city name.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setWeather(null);

            const response = await API.get(
                `/weather?city=${encodeURIComponent(city)}`
            );

            setWeather(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to fetch weather. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 px-5 py-10">
            <div className="mx-auto max-w-4xl">

                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Travel Weather
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Check the weather before starting your journey.
                    </p>
                </div>

                <form
                    onSubmit={fetchWeather}
                    className="mb-8 flex gap-3"
                >
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter destination city..."
                        className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                        <Search size={18} />
                        {loading ? "Searching..." : "Search"}
                    </button>
                </form>

                {error && (
                    <div className="mb-6 rounded-xl bg-red-100 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {loading && (
                    <p className="text-center text-slate-500">
                        Loading weather information...
                    </p>
                )}

                {weather && (
                    <div className="rounded-3xl bg-white p-8 shadow-lg">

                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-bold text-slate-800">
                                {weather.city}, {weather.country}
                            </h2>

                            <img
                                src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                                alt={weather.description}
                                className="mx-auto h-24 w-24"
                            />

                            <h3 className="text-5xl font-bold text-blue-600">
                                {Math.round(weather.temperature)}°C
                            </h3>

                            <p className="mt-2 capitalize text-slate-500">
                                {weather.description}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            <WeatherCard
                                icon={<ThermometerSun />}
                                title="Feels Like"
                                value={`${weather.feelsLike}°C`}
                            />

                            <WeatherCard
                                icon={<Cloud />}
                                title="Temperature Range"
                                value={`${weather.minTemperature}°C - ${weather.maxTemperature}°C`}
                            />

                            <WeatherCard
                                icon={<Droplets />}
                                title="Humidity"
                                value={`${weather.humidity}%`}
                            />

                            <WeatherCard
                                icon={<Wind />}
                                title="Wind Speed"
                                value={`${weather.windSpeed} m/s`}
                            />

                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function WeatherCard({ icon, title, value }) {
    return (
        <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                {icon}
            </div>

            <div>
                <p className="text-sm text-slate-500">{title}</p>
                <p className="font-bold text-slate-800">{value}</p>
            </div>
        </div>
    );
}

export default Weather;