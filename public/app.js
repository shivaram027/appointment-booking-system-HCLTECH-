const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");
const bookButton = document.getElementById("bookButton");
const appointmentList = document.getElementById("appointmentList");
const refreshButton = document.getElementById("refreshButton");

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  message.className = "message";

  const booking = {
    patientName: document.getElementById("patientName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    doctor: document.getElementById("doctor").value,
    timeSlot: document.getElementById("timeSlot").value
  };

  bookButton.disabled = true;
  bookButton.textContent = "Booking...";

  try {
    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Booking failed.");

    message.textContent = `${result.message} Booking ID: ${result.appointment.id}`;
    message.classList.add("success");
    bookingForm.reset();
    await loadAppointments();
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  } finally {
    bookButton.disabled = false;
    bookButton.textContent = "Book appointment";
  }
});

async function loadAppointments() {
  appointmentList.textContent = "Loading appointments...";
  try {
    const response = await fetch("/api/appointments");
    const result = await response.json();
    appointmentList.replaceChildren();

    if (!result.appointments.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "No appointments booked yet.";
      appointmentList.appendChild(empty);
      return;
    }

    result.appointments.forEach(appointment => {
      const card = document.createElement("div");
      card.className = "appointment";
      const id = document.createElement("p");
      id.className = "appointment-id";
      id.textContent = appointment.id;
      const name = document.createElement("strong");
      name.textContent = appointment.patientName;
      const doctor = document.createElement("p");
      doctor.textContent = appointment.doctor;
      const slot = document.createElement("p");
      slot.textContent = `Time: ${appointment.timeSlot}`;
      const phone = document.createElement("p");
      phone.textContent = `Phone: ${appointment.phone}`;
      card.append(id, name, doctor, slot, phone);
      appointmentList.appendChild(card);
    });
  } catch {
    appointmentList.textContent = "Could not load appointments. Please refresh.";
  }
}

refreshButton.addEventListener("click", loadAppointments);
loadAppointments();