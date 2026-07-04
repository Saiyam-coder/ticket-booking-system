const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema(
  {
    seatNumber: String,

    category: {
      type: String,
      enum: ["Premium", "Standard"],
      default: "Standard",
    },
  },
  { _id: false }
);

const venueSchema = new mongoose.Schema(
  {
    venueName: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    seats: [seatSchema],
  },
  {
    timestamps: true,
  }
);


module.exports =
  mongoose.models.Venue || mongoose.model("Venue", venueSchema);