import axios from "axios";

export const getWeather = async (req, res) => {
    try {
        const { city } = req.query;

        if (!city || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a city name."
            });
        }

        const apiKey = process.env.WEATHER_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                success: false,
                message: "Weather API key is not configured."
            });
        }

        const response = await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
                params: {
                    q: city.trim(),
                    appid: apiKey,
                    units: "metric"
                }
            }
        );

        const weather = response.data;

        return res.status(200).json({
            success: true,
            city: weather.name,
            country: weather.sys.country,
            temperature: weather.main.temp,
            feelsLike: weather.main.feels_like,
            minTemperature: weather.main.temp_min,
            maxTemperature: weather.main.temp_max,
            humidity: weather.main.humidity,
            windSpeed: weather.wind.speed,
            condition: weather.weather[0].main,
            description: weather.weather[0].description,
            icon: weather.weather[0].icon
        });

    } catch (error) {
        console.error(
            "Weather API Error:",
            error.response?.data || error.message
        );

        return res.status(
            error.response?.status === 404 ? 404 : 500
        ).json({
            success: false,
            message:
                error.response?.data?.message ||
                "Unable to fetch weather information."
        });
    }
};