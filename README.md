# Appointment Booking System

REST API-based doctor appointment booking app built with Node.js and Express.js.

## Features
- Patient name and 10-digit Indian mobile number validation.
- Doctor and time-slot selection.
- Prevents duplicate bookings for the same doctor and time slot.
- HTTP 201, 400 and 409 responses.
- Saves records in `appointments.json`.
- Displays saved appointments in the browser.

## Run
1. Open this folder in VS Code.
2. Open the terminal in this folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open http://localhost:3001

## API endpoints

### Book appointment
`POST http://localhost:3001/api/appointments`

Header: `Content-Type: application/json`

Example JSON:
```json
{
  "patientName": "Ravi Kumar",
  "phone": "9876543210",
  "doctor": "Dr. Anil Kumar",
  "timeSlot": "09:00 AM"
}
```

Responses:
- 201 Created: appointment booked.
- 400 Bad Request: invalid or missing details.
- 409 Conflict: doctor already booked for that time slot.

### Get appointments
`GET http://localhost:3001/api/appointments`

### Health check
`GET http://localhost:3001/api/health`

## Test duplicate booking
Book Dr. Anil Kumar at 09:00 AM twice. The first request should return 201; the second should return 409. Choose another slot to book successfully.

## GitHub
```bash
git init
git add .
git commit -m "Complete appointment booking REST API"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

This is a learning project using a JSON file and sample doctors/time slots. Do not use real patient data or deploy it for production.
