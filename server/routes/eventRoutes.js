

const express = require("express");
const router = express.Router();

const {
  createEvent,
  getEvents,
  getEventById,
  getRevenueSummary,
} = require("../controller/eventController");


const {
  auth,
  isOrganiser,
} = require("../middleware/auth");
// Create Event
router.post("/create", auth, isOrganiser, createEvent);

// Get All Events
router.get("/", getEvents);

// Get Single Event
router.get("/:id", getEventById);

// Revenue Summary
router.get("/summary/:id", auth, isOrganiser, getRevenueSummary);

module.exports = router;