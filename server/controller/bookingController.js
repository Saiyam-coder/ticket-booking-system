
const Booking = require("../models/Booking");
const Event = require("../models/Event");
const Waitlist = require("../models/waitlist");
const User = require("../models/User");

const generateQR = require("../utils/qrGenerator");
const sendEmail = require("../utils/sendEmail");

// =======================
// Create Booking
// =======================
const createBooking = async (req, res) => {
  try {
    const { eventId, seatNumber, category } = req.body;

    // Check Event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event Not Found",
      });
    }

    // Seat Already Booked
    const alreadyBooked = await Booking.findOne({
      event: eventId,
      seatNumber,
      bookingStatus: "Booked",
    });

    if (alreadyBooked) {
      return res.status(400).json({
        success: false,
        message: "Seat Already Booked",
      });
    }

    // Price
    const amount =
      category === "Premium"
        ? event.premiumPrice
        : event.standardPrice;

    // Create Booking
    const booking = await Booking.create({
      user: req.user.id,
      event: eventId,
      seatNumber,
      category,
      amount,
    });

    // Generate QR
    const qrCode = await generateQR(booking);

    booking.qrCode = qrCode;

    await booking.save();

    // Fetch User
    const user = await User.findById(req.user.id);

    // Send Email
    if (user) {
      await sendEmail(
        user.email,
        "Ticket Booking Confirmation",
        `Hello ${user.name},

Your ticket has been booked successfully.

Event : ${event.title}

Seat : ${seatNumber}

Category : ${category}

Amount : ₹${amount}

Thank You.`
      );
    }

    res.status(201).json({
      success: true,
      message: "Ticket Booked Successfully",
      booking,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Booking Failed",
    });

  }
};

// =======================
// My Bookings
// =======================
const myBookings = async (req, res) => {

  try {

    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("event")
      .populate("user", "name email");

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error Fetching Bookings",
    });

  }

};

// =======================
// Cancel Booking
// =======================
const cancelBooking = async (req, res) => {

  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking Not Found",
      });
    }

    booking.bookingStatus = "Cancelled";

    await booking.save();

    // Check Waitlist
    const nextUser = await Waitlist.findOne({
      event: booking.event,
      status: "Waiting",
    }).sort({ createdAt: 1 });

    if (nextUser) {

      nextUser.status = "Confirmed";

      await nextUser.save();

      await Booking.create({
        user: nextUser.user,
        event: booking.event,
        seatNumber: booking.seatNumber,
        category: booking.category,
        amount: booking.amount,
        bookingStatus: "Booked",
      });

    }

    res.status(200).json({
      success: true,
      message: "Booking Cancelled Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error Cancelling Booking",
    });

  }

};
// Customer Booking History
const getMyBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("event", "title date time")
      .populate("user", "name email");

    res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch booking history",
    });

  }
};

module.exports = {
  createBooking,
  myBookings,
  cancelBooking,
  getMyBookings,
};