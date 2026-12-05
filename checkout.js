// DarkCart Checkout page JavaScript

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
}

// Demo checkout validation: connect this form to your order API later.
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
  checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!checkoutForm.reportValidity()) return;

    alert("Order details validated. Connect this checkout to your order API.");
  });
}
