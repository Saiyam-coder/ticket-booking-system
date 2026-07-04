const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: String,

    organiser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Venue",
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    premiumPrice: {
      type: Number,
      default: 500,
    },

    standardPrice: {
      type: Number,
      default: 300,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Event || mongoose.model("Event", eventSchema);