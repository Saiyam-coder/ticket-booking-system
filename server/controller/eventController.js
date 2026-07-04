const Event = require("../models/Event");
const Venue = require("../models/venue");

// Create Event (Organiser)
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      venueId,
      date,
      time,
      ticketPrice,
    } = req.body;

    if (
      !title ||
      !description ||
      !venueId ||
      !date ||
      !time ||
      !ticketPrice
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const venue = await Venue.findById(venueId);

    if (!venue) {
      return res.status(404).json({
        success: false,
        message: "Venue not found",
      });
    }

    const event = await Event.create({
      title,
      description,
      venue: venueId,
      organiser: req.user.id,
      date,
      time,
      ticketPrice,
    });

    res.status(201).json({
      success: true,
      message: "Event Created Successfully",
      event,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to create event",
    });
  }
};

// Get All Events
const getEvents = async (req, res) => {
  try {

    const events = await Event.find()
      .populate("venue")
      .populate("organiser", "name email");

    res.status(200).json({
      success: true,
      events,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Failed to fetch events",
    });

  }
};

// Get Single Event
const getEventById = async (req, res) => {
  try {

    const event = await Event.findById(req.params.id)
      .populate("venue")
      .populate("organiser", "name email");

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      event,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Failed to fetch event",
    });

  }
};


// Organiser Revenue Summary
const getRevenueSummary = async (req, res) => {
  try {

    const Booking = require("../models/Booking");

    const eventId = req.params.id;

    const bookings = await Booking.find({
      event: eventId,
      bookingStatus: "Booked",
    });

    const totalBookings = bookings.length;

    const totalRevenue = bookings.reduce((sum, booking) => {
      return sum + booking.amount;
    }, 0);

    res.status(200).json({
      success: true,
      totalBookings,
      totalRevenue,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch summary",
    });

  }
};

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  getRevenueSummary,
};