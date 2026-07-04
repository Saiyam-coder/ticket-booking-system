const express = require("express");
const router = express.Router();

const {
  createVenue,
  getVenues,
} = require("../controller/venueController");



const {
  auth,
  isAdmin,
} = require("../middleware/auth");

// Create Venue (Admin Only)
router.post("/create", auth, isAdmin, createVenue);

// Get All Venues
router.get("/", getVenues);

module.exports = router;