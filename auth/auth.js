// =============================
// 🌸 Shivam Admin Auth System
// =============================

// 🔹 Admin credentials (yahan tum apne hisaab se change kar sakte ho)
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "12345";

// 🔹 Login function (call hota hai jab login form submit hota hai)
function loginAdmin(event) {
  event.preventDefault();

  const email = document.querySelector('input[name="Email"]').value.trim();
  const password = document.querySelector('input[name="password"]').value.trim();

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    // 🔸 Token generate
    const token = "token_" + Date.now();

    // 🔸 Local storage me save
    localStorage.setItem("adminToken", token);

    alert("✅ Login successful!");
    window.location.href = "../pages/index.html"; // Admin dashboard page
  } else {
    alert("❌ Invalid email or password!");
  }
}

// 🔹 Logout function (sab admin pages use kar sakte hain)
function logout() {
  localStorage.removeItem("adminToken");
  alert("You have been logged out!");
  window.location.href = "../auth/admin_login.html";
}

// 🔹 Token verification (auto run for all admin pages except login)
function checkAuth() {
  const token = localStorage.getItem("adminToken");
  if (!token) {
    alert("Access Denied! Please login first.");
    window.location.href = "../auth/admin_login.html";
  }
}

// =============================
// 🚀 Auto Security Check
// =============================
document.addEventListener("DOMContentLoaded", () => {
  // Agar current page login page nahi hai, toh token check karo
  const currentPage = window.location.pathname;
  if (!currentPage.includes("admin_login.html")) {
    checkAuth();
  }
});
