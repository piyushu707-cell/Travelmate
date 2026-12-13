import axios from "axios";

const NOMINATIM_URL = "https://nominatim.openstreetmap.org";
const OSRM_URL = "https://router.project-osrm.org";

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// Convert a location name into latitude and longitude.
const geocodeLocation = async (location) => {
    const response = await axios.get(`${NOMINATIM_URL}/search`, {
        params: {
            q: location,
            format: "json",
            limit: 1
        },
        headers: {
            "User-Agent": "TravelMateCollegeProject/1.0"
        },
        timeout: 15000
    });

    if (!response.data || response.data.length === 0) {
        throw new Error(`Location not found: ${location}`);
    }

    return {
        lat: Number(response.data[0].lat),
        lon: Number(response.data[0].lon)
    };
};

// Get city/state information for a coordinate.
const reverseGeocode = async (lat, lon) => {
    try {
        const response = await axios.get(
            `${NOMINATIM_URL}/reverse`,
            {
                params: {
                    lat,
                    lon,
                    format: "json",
                    zoom: 10
                },
                headers: {
                    "User-Agent": "TravelMateCollegeProject/1.0"
                },
                timeout: 15000
            }
        );

        const address = response.data?.address || {};

        return (
            address.city ||
            address.town ||
            address.village ||
            address.municipality ||
            address.county ||
            address.state ||
            ""
        );
    } catch (error) {
        console.error("Reverse geocoding error:", error.message);
        return "";
    }
};

// Calculate a road route using OSRM.
export const calculateRoadRoute = async (startLocation, endLocation) => {
    try {
        if (!startLocation || !endLocation) {
            throw new Error("Starting point and destination are required.");
        }

        // Find coordinates.
        const start = await geocodeLocation(startLocation);

        // Nominatim public service usage: keep requests spaced.
        await sleep(1100);

        const end = await geocodeLocation(endLocation);

        // OSRM expects longitude,latitude.
        const coordinates = `${start.lon},${start.lat};${end.lon},${end.lat}`;

        const response = await axios.get(
            `${OSRM_URL}/route/v1/driving/${coordinates}`,
            {
                params: {
                    overview: "full",
                    geometries: "geojson",
                    steps: true
                },
                timeout: 20000
            }
        );

        if (
            response.data.code !== "Ok" ||
            !response.data.routes?.length
        ) {
            throw new Error("Unable to calculate this road route.");
        }

        const route = response.data.routes[0];

        // Sample up to four intermediate positions from route geometry.
        const routeCoordinates = route.geometry?.coordinates || [];
        const intermediateLocations = [];

        if (routeCoordinates.length > 2) {
            const sampleCount = Math.min(4, routeCoordinates.length - 2);

            for (let i = 1; i <= sampleCount; i++) {
                const index = Math.floor(
                    (i * (routeCoordinates.length - 1)) /
                    (sampleCount + 1)
                );

                const [lon, lat] = routeCoordinates[index];

                await sleep(1100);

                const place = await reverseGeocode(lat, lon);

                if (
                    place &&
                    place.toLowerCase() !== startLocation.toLowerCase() &&
                    place.toLowerCase() !== endLocation.toLowerCase() &&
                    !intermediateLocations.some(
                        (item) => item.toLowerCase() === place.toLowerCase()
                    )
                ) {
                    intermediateLocations.push(place);
                }
            }
        }

        const distanceKm = Number(
            (route.distance / 1000).toFixed(1)
        );

        const durationMinutes = Math.round(route.duration / 60);

        const hours = Math.floor(durationMinutes / 60);
        const minutes = durationMinutes % 60;

        let estimatedDuration = "";

        if (hours > 0) {
            estimatedDuration += `${hours} hr `;
        }

        if (minutes > 0) {
            estimatedDuration += `${minutes} min`;
        }

        if (!estimatedDuration) {
            estimatedDuration = "Less than 1 min";
        }

        const routeDetails = [
            startLocation,
            ...intermediateLocations,
            endLocation
        ];

        return {
            distance: distanceKm,
            estimatedDuration: estimatedDuration.trim(),
            routeDetails,
            routeGeometry: route.geometry,
            routeSource: "OpenStreetMap / OSRM",
            routeStatus: "Calculated"
        };
    } catch (error) {
        console.error("Route Calculation Error:", error.message);

        return {
            distance: 0,
            estimatedDuration: "",
            routeDetails: [],
            routeGeometry: null,
            routeSource: "OpenStreetMap / OSRM",
            routeStatus: "Unavailable",
            routeError: error.message
        };
    }};