// notification.js

const API = "https://flower-yzko.onrender.com/api";

// 🔊 SOUND
const sound = new Audio("../assets/sound/notification.wav");
sound.volume = 1;

// 🔢 state
let lastCount = 0;
let isFirstLoad = true;
let audioEnabled = false; // 🔥 autoplay control

function initNotification() {

  const bell = document.getElementById("bell");
  const dropdown = document.getElementById("dropdown");
  const badge = document.getElementById("badge");

  if (!bell || !dropdown || !badge) return;

  // 🔔 Notification permission
  if (Notification.permission !== "granted") {
    Notification.requestPermission();
  }

  // =========================
  // LOAD NOTIFICATIONS
  // =========================
  async function loadNotifications() {
    try {
      const res = await fetch(`${API}/notifications`);
      const data = await res.json();

      dropdown.innerHTML = "";

      data.forEach((n) => {

        if (n.read) return;

        const div = document.createElement("div");
        div.className = "notification-item";
        div.innerHTML = `<b>${n.title}</b><br>${n.message}`;

        div.onclick = async () => {
          try {
            await fetch(`${API}/notifications/read/${n.id}`, {
              method: "PUT",
              keepalive: true
            });
          } catch (err) {
            console.error("Read error:", err);
          }

          refreshNotifications();
          window.location.href = "https://flower-yzko.onrender.com/pages/booking.html";
        };

        dropdown.appendChild(div);
      });

    } catch (err) {
      console.error("Notification error:", err);
    }
  }

  // =========================
  // LOAD COUNT + SOUND
  // =========================
  async function loadCount() {
    try {
      const res = await fetch(`${API}/notifications/count`);
      const count = await res.json();

      badge.innerText = count;

      // 🔥 SOUND ONLY WHEN NEW DATA ARRIVES
      if (!isFirstLoad && count > lastCount) {

        console.log("🔔 New booking detected");

        // 🔊 sound
        if (audioEnabled) {
          sound.currentTime = 0;
          sound.play().catch(() => {});
        }

        // 🔔 browser notification
        if (Notification.permission === "granted") {
          new Notification("New Booking", {
            body: "You have a new booking!",
            icon: "../assets/logo.jpg"
          });
        }
      }

      lastCount = count;
      isFirstLoad = false;

    } catch (err) {
      console.error("Count error:", err);
    }
  }

  // =========================
  function refreshNotifications() {
    loadNotifications();
    loadCount();
  }

  // first load
  refreshNotifications();

  // auto refresh
  setInterval(refreshNotifications, 5000);

  // toggle dropdown
  bell.onclick = () => {
    dropdown.classList.toggle("hidden");
  };
}

// =========================
// 🔥 AUTOPLAY FIX (IMPORTANT)
// =========================
document.addEventListener("click", () => {
  audioEnabled = true;

  sound.play()
    .then(() => {
      sound.pause();
      sound.currentTime = 0;
    })
    .catch(() => {});
}, { once: true });

// =========================
document.addEventListener("DOMContentLoaded", initNotification);