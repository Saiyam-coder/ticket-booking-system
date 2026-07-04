const express = require("express");
const router = express.Router();

const {
  joinWaitlist,
  getWaitlist,
} = require("../controller/waitlistController");


const {
  auth,
  isCustomer,
} = require("../middleware/auth");

// Join Waitlist
router.post("/join", auth, isCustomer, joinWaitlist);

// Get Waitlist
router.get("/", auth, getWaitlist);

module.exports = router;