// ==========================================
// 1. INITIALIZE PAGE STATES ON LOAD
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
// --- For login.html ---
const modal = document.querySelector(".modal");
if (modal) {
modal.style.display = "none";
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
loginForm.addEventListener("submit", (event) => {
event.preventDefault();
validateLogin();
});
}

// --- For index.html ---
const sidebar = document.querySelector(".nav-sidebar");
const navItems = document.querySelectorAll(".nav-sidebar ul li a, .nav-sidebar ul li span");

if (sidebar) {
sidebar.style.width = "50px";
sidebar.style.transition = "width 0.3s ease";
}

navItems.forEach((item) => {
item.style.opacity = "0";
item.style.visibility = "hidden";
item.style.transition = "opacity 0.3s ease";
});
});

// ==========================================
// 2. LOGIN VALIDATION (Called by LOG IN button)
// ==========================================
function validateLogin() {
if (window.event) {
window.event.preventDefault();
}

const username = document.getElementById("uname").value.trim();
const password = document.getElementById("pwd").value.trim();
const modal = document.querySelector(".modal");

// Hardcoded credentials
const VALID_USER = "admin";
const VALID_PASS = "password2018";

if (username === VALID_USER && password === VALID_PASS) {
window.location.href = "index.html";
} else {
if (modal) {
modal.style.display = "block"; // Change to "flex" if needed by style.css
}
}
}

// ==========================================
// 3. DISMISS MODAL (Called by TRY AGAIN button)
// ==========================================
function dismissModal() {
const modal = document.querySelector(".modal");
if (modal) {
modal.style.display = "none";
}
}

// ==========================================
// 4. SIDEBAR TOGGLE (Called by toggleNav() in index.html)
// ==========================================
let toggleNavStatus = false;
function toggleNav() {
const sidebar = document.querySelector(".nav-sidebar");
const toggleBtn = document.querySelector(".btn-toggle-nav");
const navItems = document.querySelectorAll(".nav-sidebar ul li a, .nav-sidebar ul li span");

if (!toggleNavStatus) {
// Open sidebar to 272px
if (sidebar) sidebar.style.width = "272px";
if (toggleBtn) {
toggleBtn.style.transition = "transform 0.3s ease";
toggleBtn.style.transform = "rotate(90deg)";
}
navItems.forEach((item) => {
item.style.visibility = "visible";
item.style.opacity = "1";
});
toggleNavStatus = true;
} else {
// Close sidebar to 50px
if (sidebar) sidebar.style.width = "50px";
if (toggleBtn) {
toggleBtn.style.transition = "transform 0.3s ease";
toggleBtn.style.transform = "rotate(0deg)";
}
navItems.forEach((item) => {
item.style.opacity = "0";
item.style.visibility = "hidden";
});
toggleNavStatus = false;
}
}
