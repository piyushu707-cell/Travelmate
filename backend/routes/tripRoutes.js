import express from "express";

import {
    createTrip,
    getMyTrips,
    getTripById,
    updateTrip,
    deleteTrip
} from "../controllers/tripController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Create a new trip
router.post("/", authMiddleware, createTrip);

// Get all trips of logged-in user
router.get("/", authMiddleware, getMyTrips);

// Get a single trip
router.get("/:id", authMiddleware, getTripById);

// Update a trip
router.put("/:id", authMiddleware, updateTrip);

// Delete a trip
router.delete("/:id", authMiddleware, deleteTrip);

export default router;