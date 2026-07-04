

const express = require("express");
const router = express.Router();

const {
  createBooking,
  myBookings,
  cancelBooking,
  getMyBookings,
} = require("../controller/bookingController");


const {
  auth,
  isCustomer,
} = require("../middleware/auth");

const {
  joinWaitlist,
} = require("../controller/waitlistController");

// Book Ticket
router.post("/book", auth, isCustomer, createBooking);

// My Bookings
router.get("/my-bookings", auth, isCustomer, myBookings);

// Booking History
router.get("/history", auth, isCustomer, getMyBookings);

// Cancel Booking
router.put("/cancel/:id", auth, isCustomer, cancelBooking);

// Join Waitlist
router.post("/waitlist", auth, isCustomer, joinWaitlist);

module.exports = router;