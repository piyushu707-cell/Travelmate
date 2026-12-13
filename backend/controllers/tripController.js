import Trip from "../models/Trip.js";

const validTransportModes = ["Car", "Bike", "Bus"];

// ==========================================
// VALIDATE TRANSPORT
// ==========================================

const validateTransport = (transport) => {
    if (transport === null) return null;

    if (typeof transport !== "object" || Array.isArray(transport)) {
        throw new Error("Invalid transport details.");
    }

    if (!validTransportModes.includes(transport.mode)) {
        throw new Error("Please select Car, Bike or Bus.");
    }

    const distance = Number(transport.distance ?? 0);
    const fuelCost = Number(transport.estimatedFuelCost ?? 0);

    if (!Number.isFinite(distance) || distance < 0) {
        throw new Error("Invalid route distance.");
    }

    if (!Number.isFinite(fuelCost) || fuelCost < 0) {
        throw new Error("Invalid estimated fuel cost.");
    }

    return {
        mode: transport.mode,
        distance,
        estimatedDuration: String(transport.estimatedDuration || ""),
        estimatedFuelCost: fuelCost,
        routeUrl: String(transport.routeUrl || ""),
        boardingPoint: String(transport.boardingPoint || ""),
        dropOffPoint: String(transport.dropOffPoint || ""),
        routeDetails: Array.isArray(transport.routeDetails)
            ? transport.routeDetails.filter(item => typeof item === "string")
            : []
    };
};

// ==========================================
// CREATE TRIP
// ==========================================

export const createTrip = async (req, res) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const {
            startLocation,
            endLocation,
            destinations,
            startDate,
            endDate,
            travellers,
            budget,
            preferences,
            itinerary,
            transport
        } = req.body || {};

        if (
            typeof startLocation !== "string" ||
            !startLocation.trim() ||
            typeof endLocation !== "string" ||
            !endLocation.trim() ||
            !Array.isArray(destinations) ||
            destinations.length === 0 ||
            !startDate ||
            !endDate ||
            !Number.isInteger(Number(travellers)) ||
            Number(travellers) < 1 ||
            !Number.isFinite(Number(budget)) ||
            Number(budget) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required trip details."
            });
        }

        const validDestinations = destinations
            .filter(item => typeof item === "string")
            .map(item => item.trim())
            .filter(Boolean);

        if (!validDestinations.length) {
            return res.status(400).json({
                success: false,
                message: "At least one valid destination is required."
            });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime()) ||
            end < start
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid trip dates."
            });
        }

        if (
            preferences !== undefined &&
            (!Array.isArray(preferences) ||
                !preferences.every(item => typeof item === "string"))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid travel preferences."
            });
        }

        if (itinerary !== undefined && !Array.isArray(itinerary)) {
            return res.status(400).json({
                success: false,
                message: "Itinerary must be an array."
            });
        }

        const savedTransport = transport !== undefined
            ? validateTransport(transport)
            : undefined;

        const trip = await Trip.create({
            user: req.user.id,
            startLocation: startLocation.trim(),
            endLocation: endLocation.trim(),
            destinations: validDestinations,
            startDate: start,
            endDate: end,
            travellers: Number(travellers),
            budget: Number(budget),
            preferences: preferences || [],
            itinerary: itinerary || [],
            transport: savedTransport
        });

        return res.status(201).json({
            success: true,
            message: "Trip created successfully!",
            trip
        });

    } catch (error) {
        console.error("Create Trip Error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to create trip."
        });
    }
};

// ==========================================
// GET ALL USER TRIPS
// ==========================================

export const getMyTrips = async (req, res) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const trips = await Trip.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: trips.length,
            trips
        });

    } catch (error) {
        console.error("Get Trips Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch trips."
        });
    }
};

// ==========================================
// GET SINGLE TRIP
// ==========================================

export const getTripById = async (req, res) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const trip = await Trip.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found."
            });
        }

        return res.status(200).json({
            success: true,
            trip
        });

    } catch (error) {
        console.error("Get Trip Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch trip."
        });
    }
};

// ==========================================
// UPDATE TRIP
// ==========================================

export const updateTrip = async (req, res) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const allowedFields = [
            "startLocation",
            "endLocation",
            "destinations",
            "startDate",
            "endDate",
            "travellers",
            "budget",
            "preferences",
            "itinerary",
            "transport",
            "status"
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (!Object.keys(updates).length) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided."
            });
        }

        const existingTrip = await Trip.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!existingTrip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found."
            });
        }

        const finalStart = new Date(
            updates.startDate ?? existingTrip.startDate
        );

        const finalEnd = new Date(
            updates.endDate ?? existingTrip.endDate
        );

        if (
            Number.isNaN(finalStart.getTime()) ||
            Number.isNaN(finalEnd.getTime()) ||
            finalEnd < finalStart
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid trip dates."
            });
        }

        if (updates.destinations !== undefined) {
            if (
                !Array.isArray(updates.destinations) ||
                !updates.destinations.length ||
                !updates.destinations.every(item =>
                    typeof item === "string" && item.trim()
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide valid destinations."
                });
            }

            updates.destinations = updates.destinations.map(
                item => item.trim()
            );
        }

        if (updates.travellers !== undefined) {
            if (
                !Number.isInteger(Number(updates.travellers)) ||
                Number(updates.travellers) < 1
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid number of travellers."
                });
            }

            updates.travellers = Number(updates.travellers);
        }

        if (updates.budget !== undefined) {
            if (
                !Number.isFinite(Number(updates.budget)) ||
                Number(updates.budget) <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid budget."
                });
            }

            updates.budget = Number(updates.budget);
        }

        if (updates.preferences !== undefined) {
            if (
                !Array.isArray(updates.preferences) ||
                !updates.preferences.every(item => typeof item === "string")
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid preferences."
                });
            }
        }

        if (
            updates.itinerary !== undefined &&
            !Array.isArray(updates.itinerary)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid itinerary."
            });
        }

        if (updates.transport !== undefined) {
            updates.transport = validateTransport(updates.transport);
        }

        if (updates.status !== undefined &&
            !["Planning", "Upcoming", "Completed"].includes(updates.status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid trip status."
            });
        }

        const trip = await Trip.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Trip updated successfully!",
            trip
        });

    } catch (error) {
        console.error("Update Trip Error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to update trip."
        });
    }
};

// ==========================================
// DELETE TRIP
// ==========================================

export const deleteTrip = async (req, res) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const trip = await Trip.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Trip deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Trip Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete trip."
        });
    }
};