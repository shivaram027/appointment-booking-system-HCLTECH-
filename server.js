const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, "appointments.json");
const DOCTORS = ["Dr. Anil Kumar", "Dr. Priya Sharma", "Dr. Rahul Reddy"];
const TIME_SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readAppointments() {
  try {
    if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]");
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (error) {
    console.error("Error reading appointments:", error.message);
    return [];
  }
}

function saveAppointments(appointments) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(appointments, null, 2));
}

app.post("/api/appointments", (req, res) => {
  const { patientName, phone, doctor, timeSlot } = req.body || {};

  if (typeof patientName !== "string" ||
      patientName.trim().length < 2 ||
      !/^[a-zA-Z ]+$/.test(patientName.trim())) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid patient name (letters and spaces, at least 2 characters)."
    });
  }

  if (typeof phone !== "string" || !/^[6-9]\d{9}$/.test(phone.trim())) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid 10-digit Indian mobile number."
    });
  }

  if (!DOCTORS.includes(doctor)) {
    return res.status(400).json({ success: false, message: "Please select a valid doctor." });
  }

  if (!TIME_SLOTS.includes(timeSlot)) {
    return res.status(400).json({ success: false, message: "Please select a valid time slot." });
  }

  const appointments = readAppointments();
  const duplicate = appointments.some(a => a.doctor === doctor && a.timeSlot === timeSlot);

  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: "This doctor is already booked for the selected time slot. Please choose another slot."
    });
  }

  const appointment = {
    id: `APT-${String(appointments.length + 1).padStart(4, "0")}`,
    patientName: patientName.trim(),
    phone: phone.trim(),
    doctor,
    timeSlot,
    createdAt: new Date().toISOString()
  };

  appointments.push(appointment);
  saveAppointments(appointments);

  return res.status(201).json({
    success: true,
    message: "Appointment booked successfully.",
    appointment
  });
});

app.get("/api/appointments", (req, res) => {
  const appointments = readAppointments();
  res.status(200).json({ success: true, count: appointments.length, appointments });
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Appointment API is running." });
});

app.listen(PORT, () => {
  console.log(`Appointment Booking System running at http://localhost:${PORT}`);
});