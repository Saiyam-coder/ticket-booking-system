const Venue = require("../models/Venue");

// Create Venue
const createVenue = async (req, res) => {
  try {
    const { venueName, city, seats } = req.body;

    if (!venueName || !city || !seats || seats.length === 0) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const venue = await Venue.create({
      venueName,
      city,
      seats,
    });

    return res.status(201).json({
      success: true,
      message: "Venue Created Successfully",
      venue,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Failed to Create Venue",
    });
  }
};

// Get All Venues
const getVenues = async (req, res) => {
  try {

    const venues = await Venue.find();

    return res.status(200).json({
      success: true,
      venues,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Unable to Fetch Venues",
    });

  }
};

module.exports = {
  createVenue,
  getVenues,
};