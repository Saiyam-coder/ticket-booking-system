const Waitlist = require("../models/waitlist");

// Join Waitlist
const joinWaitlist = async (req, res) => {
  try {

    const { eventId } = req.body;

    const alreadyJoined = await Waitlist.findOne({
      user: req.user.id,
      event: eventId,
    });

    if (alreadyJoined) {
      return res.status(400).json({
        success: false,
        message: "Already in Waitlist",
      });
    }

    const waitlist = await Waitlist.create({
      user: req.user.id,
      event: eventId,
    });

    res.status(201).json({
      success: true,
      message: "Added to Waitlist",
      waitlist,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });

  }
};

// Get Waitlist
const getWaitlist = async (req, res) => {
  try {

    const waitlist = await Waitlist.find()
      .populate("user", "name email")
      .populate("event", "title");

    res.status(200).json({
      success: true,
      waitlist,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });

  }
};

module.exports = {
  joinWaitlist,
  getWaitlist,
};