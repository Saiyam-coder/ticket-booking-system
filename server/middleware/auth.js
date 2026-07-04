const jwt = require("jsonwebtoken");

// Verify Logged In User
const auth = async (req, res, next) => {
  try {
    const token =
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access Denied. Token Missing",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }
};

// Only Admin
const isAdmin = (req, res, next) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin Access Only",
    });
  }

  next();
};

// Only Organiser
const isOrganiser = (req, res, next) => {

  if (req.user.role !== "organiser") {
    return res.status(403).json({
      success: false,
      message: "Organiser Access Only",
    });
  }

  next();
};

// Only Customer
const isCustomer = (req, res, next) => {

  if (req.user.role !== "customer") {
    return res.status(403).json({
      success: false,
      message: "Customer Access Only",
    });
  }

  next();
};

module.exports = {
  auth,
  isAdmin,
  isOrganiser,
  isCustomer,
};