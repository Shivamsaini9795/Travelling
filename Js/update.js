document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("updateForm");

  // 🔹 Get booking data from localStorage (saved in editBooking())
  const bookingData = JSON.parse(localStorage.getItem("editBooking"));
  if (!bookingData) {
    alert("⚠️ No booking data found!");
    window.location.href = "booking.html";
    return;
  }

  // 🔹 Autofill form fields
  document.getElementById("name").value = bookingData.name || "";
  document.getElementById("phone").value = bookingData.phone || "";
  document.getElementById("eventType").value = bookingData.eventType || "";
  document.getElementById("date").value = bookingData.date || bookingData.eventDate || "";
  document.getElementById("message").value = bookingData.message || "";

  // 🔹 On form submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updatedBooking = {
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      eventType: document.getElementById("eventType").value.trim(),
      date: document.getElementById("date").value, // @JsonProperty("date") is mapped to eventDate
      message: document.getElementById("message").value.trim(),
    };

    try {
      const response = await fetch(`https://flower-yzko.onrender.com/api/bookings/${bookingData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedBooking),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Update failed: ${errorText}`);
      }

      alert("✅ Booking updated successfully!");
      localStorage.removeItem("editBooking");
      window.location.href = "booking.html"; // Redirect back
    } catch (err) {
      console.error("Update error:", err);
      alert("❌ Failed to update booking!");
    }
  });
});
