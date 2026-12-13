import mongoose from "mongoose";

// ==========================================
// MEAL OPTION SCHEMA
// ==========================================

const mealOptionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        imageUrl: {
            type: String,
            default: ""
        },
        mapUrl: {
            type: String,
            default: ""
        }
    },
    { _id: false }
);

// ==========================================
// DAILY ITINERARY SCHEMA
// ==========================================

const itineraryDaySchema = new mongoose.Schema(
    {
        day: {
            type: Number,
            required: true
        },
        title: {
            type: String,
            trim: true
        },
        activities: {
            type: [String],
            default: []
        },
        meals: {
            breakfast: {
                type: [mealOptionSchema],
                default: []
            },
            lunch: {
                type: [mealOptionSchema],
                default: []
            },
            dinner: {
                type: [mealOptionSchema],
                default: []
            }
        }
    },
    { _id: true }
);

// ==========================================
// TRANSPORT SCHEMA
// ==========================================

const transportSchema = new mongoose.Schema(
    {
        mode: {
            type: String,
            enum: ["Car", "Bike", "Bus"],
            required: true
        },

        distance: {
            type: Number,
            default: 0,
            min: 0
        },

        estimatedDuration: {
            type: String,
            default: ""
        },

        estimatedFuelCost: {
            type: Number,
            default: 0,
            min: 0
        },

        routeUrl: {
            type: String,
            default: ""
        },

        boardingPoint: {
            type: String,
            default: ""
        },

        dropOffPoint: {
            type: String,
            default: ""
        },

        routeDetails: {
            type: [String],
            default: []
        }
    },
    { _id: false }
);

// ==========================================
// MAIN TRIP SCHEMA
// ==========================================

const tripSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        startLocation: {
            type: String,
            required: true,
            trim: true
        },

        endLocation: {
            type: String,
            required: true,
            trim: true
        },

        destinations: {
            type: [String],
            required: true,
            validate: {
                validator: function (value) {
                    return value && value.length > 0;
                },
                message: "At least one destination is required."
            }
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true,
            validate: {
                validator: function (value) {
                    return !this.startDate || value >= this.startDate;
                },
                message: "End date cannot be before the start date."
            }
        },

        travellers: {
            type: Number,
            required: true,
            min: 1
        },

        budget: {
            type: Number,
            required: true,
            min: 1
        },

        preferences: {
            type: [String],
            default: []
        },

        // Selected transport and route information
        transport: {
            type: transportSchema,
            default: undefined
        },

        itinerary: {
            type: [itineraryDaySchema],
            default: []
        },

        status: {
            type: String,
            enum: ["Planning", "Upcoming", "Completed"],
            default: "Planning"
        }
    },
    {
        timestamps: true
    }
);

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;