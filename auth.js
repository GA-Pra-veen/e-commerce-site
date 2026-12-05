// DarkCart Login / Register page JavaScript

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
}

// Login / Register tabs
const tabButtons = document.querySelectorAll("[data-tab]");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const tabs = document.querySelectorAll(".tab");

function showTab(name) {
  if (!loginForm || !registerForm) return;

  loginForm.classList.toggle("hidden", name !== "login");
  registerForm.classList.toggle("hidden", name !== "register");

  tabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.tab === name);
  });
}

tabButtons.forEach(button => {
  button.addEventListener("click", () => showTab(button.dataset.tab));
});

// Show / hide password
document.querySelectorAll(".password-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    if (!input) return;

    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    button.innerHTML = showing
      ? '<i class="fa-regular fa-eye"></i>'
      : '<i class="fa-regular fa-eye-slash"></i>';
  });
});

// Demo form handling: connect to your backend later.
if (loginForm) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();
    alert("Login form submitted. Connect this form to your backend.");
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", event => {
    event.preventDefault();
    alert("Registration form submitted. Connect this form to your backend.");
  });
}
