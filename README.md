# 🎟️ Ticket Booking System

A backend Ticket Booking System developed using Node.js, Express.js, and MongoDB.

## Features
- User Authentication
- Event Management
- Ticket Booking
- Waitlist Management
- QR Code Generation
- Email Notification
- Revenue Summary

## Tech Stack
- Node.js
- Express.js
- MongoDB
- JWT
- Nodemailer

## Run Project

```bash
npm install
npm start
```


# System Design Write-up (≤ 800 Words)
## 🔐 Authentication & Authorization

The application uses **JWT (JSON Web Token)** for authentication. After successful login, the server generates a JWT which must be included in the Authorization header for all protected APIs.

Role-based authorization is implemented for:

- **Admin** – Manages venues and administrative operations.
- **Organiser** – Creates events and views revenue summary.
- **Customer** – Books tickets, views bookings, and cancels bookings.

---

## 🗄️ Database Design

The application uses MongoDB with the following collections:

- **User**
- **Venue**
- **Event**
- **Booking**
- **Waitlist**

MongoDB ObjectId references are used to maintain relationships while minimizing data duplication.

---

## 🎫 Ticket Booking Flow

When a customer books a ticket:

1. The system validates the selected event.
2. Checks whether the selected seat is already booked.
3. Calculates ticket price based on category.
4. Creates the booking.
5. Generates a unique QR Code.
6. Sends a confirmation email to the customer.

This prevents duplicate bookings and ensures every ticket contains a unique QR code.

---

## ⏳ Waitlist Management

If a booking is cancelled:

- The booking status changes to **Cancelled**.
- The earliest customer from the waitlist is selected.
- A new booking is automatically created using the cancelled seat.
- The waitlist follows the **First Come First Serve (FCFS)** principle.

---

## 📧 Email Notification & QR Code

QR Codes are generated for every successful booking using a reusable utility function.

Email notifications are sent after successful booking using **Nodemailer**. Email failures are logged without interrupting the booking process.

---

## 💰 Revenue Summary

Organisers can view booking statistics for their events.

The system calculates:

- Total Bookings
- Total Revenue

Revenue is calculated directly from booking records to ensure consistency.

---

## 🌐 API Structure

The project follows REST architecture.

Routes are divided into:

- Authentication
- Events
- Venues
- Bookings
- Waitlist

Business logic is separated into Controllers, while authentication and authorization are handled through Middleware.

Utility modules are used for:

- QR Code Generation
- Email Service

---

## 🚀 Scalability

The modular architecture makes it easy to extend the project with additional features such as:

- Online Payment Gateway
- Live Seat Availability
- Analytics Dashboard
- Booking Reports
- Event Recommendations

The project follows a clean architecture, making it maintainable, scalable, and easy to understand.
