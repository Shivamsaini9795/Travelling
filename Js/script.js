// ==========================
// 🌸 Shivam Flower Admin Dashboard JS
// ==========================

// ✅ Base API URLs
const BOOKING_API_URL = "https://flower-yzko.onrender.com/api/bookings";
const CONTACT_API_URL = "https://flower-yzko.onrender.com/api/admin/contacts";

// 🌙 Sidebar Toggle + Mode
const body = document.querySelector("body");
const sidebar = document.querySelector("nav");
const sidebarToggle = document.querySelector(".sidebar-toggle");
const modeToggle = document.querySelector(".mode-toggle");

// 🌙 Dark Mode Restore
let getMode = localStorage.getItem("mode");
if (getMode === "dark") body.classList.add("dark");

// 📁 Sidebar State Restore
let getStatus = localStorage.getItem("status");
if (getStatus === "close") sidebar.classList.add("close");

// 🌙 Dark Mode Toggle
if (modeToggle) {
  modeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    localStorage.setItem("mode", body.classList.contains("dark") ? "dark" : "light");
  });
}

// 📁 Sidebar Toggle
if (sidebarToggle) {
  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("close");
    localStorage.setItem("status", sidebar.classList.contains("close") ? "close" : "open");
  });
}

// ==========================
// 📦 Booking Data Load
// ==========================
async function loadBookings() {
  const container = document.getElementById("bookingContainer");
  if (!container) return;

  try {
    const res = await fetch(BOOKING_API_URL);
    const bookings = await res.json();
    container.innerHTML = "";

    if (bookings.length === 0) {
      container.innerHTML = `<p style="color:gray;">No bookings found.</p>`;
      return;
    }

    let tableHTML = `
      <table class="booking-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Event Type</th>
            <th>Date</th>
            <th>Message</th>
            <th>Created At</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
    `;

    bookings.forEach((b) => {
      const createdAt = b.createdAt
        ? new Date(b.createdAt).toLocaleString("en-IN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          })
        : "-";

      tableHTML += `
        <tr>
          <td>${b.id}</td>
          <td>${b.name}</td>
          <td>${b.phone || "N/A"}</td>
          <td>${b.eventType || "N/A"}</td>
          <td>${b.date || "N/A"}</td>
          <td>${b.message || "-"}</td>
          <td>${createdAt}</td>
          <td><button class="edit-btn" onclick="editBooking(${b.id})">✏️</button></td>
          <td><button class="delete-btn" onclick="deleteBooking(${b.id})">🗑️</button></td>
        </tr>
      `;
    });

    tableHTML += `</tbody></table>`;
    container.innerHTML = tableHTML;
  } catch (error) {
    console.error("❌ Error loading bookings:", error);
    container.innerHTML = `<p style="color:red;">Error loading bookings.</p>`;
  }
}

// ==========================
// 🗑 Delete Booking
// ==========================
async function deleteBooking(id) {
  if (!confirm(`Delete booking ID ${id}?`)) return;

  try {
    const res = await fetch(`${BOOKING_API_URL}/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("✅ Booking deleted successfully");
      loadBookings();
    } else {
      alert("❌ Failed to delete booking");
    }
  } catch {
    alert("Error deleting booking");
  }
}

// ==========================
// ✏️ Edit Booking
// ==========================
async function editBooking(id) {
  try {
    const res = await fetch(`${BOOKING_API_URL}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch booking details");
    const data = await res.json();
    localStorage.setItem("editBooking", JSON.stringify(data));
    window.location.href = "../pages/Updateform.html";
  } catch (err) {
    console.error(err);
    alert("❌ Error fetching booking details!");
  }
}

// ==========================
// 📬 Contact Data Load
// ==========================
async function loadContacts() {
  const container = document.getElementById("contactContainer");
  if (!container) return;

  try {
    const res = await fetch(CONTACT_API_URL);
    if (!res.ok) throw new Error("Failed to fetch contacts");
    const contacts = await res.json();

    container.innerHTML = "";
    if (!contacts.length) {
      container.innerHTML = `<p>No contacts found.</p>`;
      return;
    }

    contacts.sort((a, b) => a.id - b.id);

    let html = `
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Message</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
    `;

    contacts.forEach((c) => {
      html += `
        <tr>
          <td>${c.id}</td>
          <td>${c.name || "-"}</td>
          <td>${c.email || "-"}</td>
          <td>${c.phone || "-"}</td>
          <td>${c.message || "-"}</td>
          <td>${c.createdAt ? new Date(c.createdAt).toLocaleString("en-IN") : "-"}</td>
        </tr>
      `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p style="color:red;">Error loading contacts.</p>`;
  }
}

// 🔍 Search Filter
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const searchText = e.target.value.toLowerCase();
    const rows = document.querySelectorAll("tbody tr");
    rows.forEach((row) => {
      const name = row.children[1]?.textContent.toLowerCase();
      row.style.display = name.includes(searchText) ? "" : "none";
    });
  });
}

// ==========================
// 🚀 Initialize
// ==========================
window.addEventListener("DOMContentLoaded", () => {
  loadBookings();
  loadContacts();
});
