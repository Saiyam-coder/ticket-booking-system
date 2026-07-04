const QRCode = require("qrcode");

const generateQR = async (booking) => {
  try {

    const qrData = `
Booking ID : ${booking._id}
Event ID : ${booking.event}
Seat : ${booking.seatNumber}
Category : ${booking.category}
Amount : ${booking.amount}
`;

    return await QRCode.toDataURL(qrData);

  } catch (error) {

    console.log(error);

    return null;

  }
};

module.exports = generateQR;