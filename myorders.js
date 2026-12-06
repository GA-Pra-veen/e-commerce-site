
// 1. GET HTML ELEMENTS

const navButtons = document.querySelectorAll(".nav-btn");

const pages = document.querySelectorAll(".page");

const filterButtons = document.querySelectorAll(".filter-btn");

const orderCards = document.querySelectorAll(".order-card");


// 2. PAGE NAVIGATION

navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        navButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        button.classList.add("active");

        const pageId = button.dataset.page;

        document.getElementById(pageId).classList.add("active");

    });

});


// 3. ORDER FILTER

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        filterOrders(selectedFilter);

    });

});


function filterOrders(status) {

    let visibleOrders = 0;

    orderCards.forEach(function(order) {

        const orderStatus = order.dataset.status;

        if (status === "All" || orderStatus === status) {

            order.style.display = "flex";

            visibleOrders++;

        } else {

            order.style.display = "none";

        }

    });

    document.getElementById("emptyMessage").style.display =
        visibleOrders === 0 ? "block" : "none";

}


// 4. ORDER STATISTICS

function updateStatistics() {

    document.getElementById("totalOrders").textContent =
        orderCards.length;

    document.getElementById("processingOrders").textContent =
        document.querySelectorAll('[data-status="Processing"]').length;

    document.getElementById("shippedOrders").textContent =
        document.querySelectorAll('[data-status="Shipped"]').length;

    document.getElementById("deliveredOrders").textContent =
        document.querySelectorAll('[data-status="Delivered"]').length;

}

updateStatistics();


// 5. GLOBAL SEARCH

const globalSearch = document.getElementById("globalSearch");

globalSearch.addEventListener("input", function() {

    const searchText = globalSearch.value.toLowerCase();

    let visibleOrders = 0;

    filterButtons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    orderCards.forEach(function(order) {

        const orderText = order.textContent.toLowerCase();

        if (orderText.includes(searchText)) {

            order.style.display = "flex";

            visibleOrders++;

        } else {

            order.style.display = "none";

        }

    });

    document.getElementById("emptyMessage").style.display =
        visibleOrders === 0 ? "block" : "none";

    document.querySelector('[data-filter="All"]').classList.add("active");

});


// 6. TRACK ORDER BUTTONS

const trackButtons = document.querySelectorAll(".track-btn");

trackButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const orderId = button.dataset.id;

        openTrackingPage(orderId);

    });

});


// 7. OPEN TRACKING PAGE

function openTrackingPage(orderId) {

    navButtons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.querySelector('[data-page="tracking"]')
        .classList.add("active");

    document.getElementById("tracking").classList.add("active");

    document.getElementById("trackingInput").value = orderId;

    searchOrder(orderId);

}


// 8. SEARCH TRACKING

document.getElementById("searchTracking")
    .addEventListener("click", function() {

        const orderId = document.getElementById("trackingInput")
            .value.trim();

        searchOrder(orderId);

    });


document.getElementById("trackingInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            const orderId = this.value.trim();

            searchOrder(orderId);

        }

    });


// 9. DISPLAY TRACKING INFORMATION

function searchOrder(orderId) {

    const trackingResult = document.getElementById("trackingResult");

    const trackingMessage = document.getElementById("trackingMessage");

    trackingResult.style.display = "none";

    trackingMessage.textContent = "";

    const selectedOrder = document.querySelector(
        '.order-card[data-id="' + orderId.toUpperCase() + '"]'
    );

    if (orderId === "") {

        trackingMessage.textContent = "Please enter an Order ID.";

        return;

    }

    if (!selectedOrder) {

        trackingMessage.textContent = "Order not found. Please check your Order ID.";

        return;

    }

    const orderName = selectedOrder.querySelector(".order-info h3").textContent;

    const orderStatus = selectedOrder.dataset.status;

    document.getElementById("trackingOrderName").textContent =
        orderName;

    document.getElementById("trackingOrderId").textContent =
        "Order #" + orderId.toUpperCase();

    updateTimeline(orderStatus);

    document.getElementById("trackingStatus").textContent =
        "Current Status: " + orderStatus;

    trackingResult.style.display = "block";

}


// 10. UPDATE TRACKING TIMELINE

function updateTimeline(status) {

    const steps = document.querySelectorAll(".timeline-step");

    const statusLevels = {
        "Pending": 1,
        "Processing": 2,
        "Shipped": 3,
        "Delivered": 4
    };

    const currentLevel = statusLevels[status];

    steps.forEach(function(step, index) {

        if (index < currentLevel) {

            step.classList.add("completed");

            step.querySelector("span").textContent = "✓";

        } else {

            step.classList.remove("completed");

            step.querySelector("span").textContent = index + 1;

        }

    });

}


// 11. ORDER DETAILS BUTTON

const detailsButtons = document.querySelectorAll(".details-btn");

detailsButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const order = button.closest(".order-card");

        const name = order.querySelector(".order-info h3").textContent;

        const details = order.querySelectorAll(".order-info p");

        const price = order.querySelector(".price").textContent;

        const status = order.dataset.status;

        alert(
            "ORDER DETAILS\n\n" +
            "Product: " + name + "\n" +
            details[0].textContent + "\n" +
            "Date: " + details[1].textContent + "\n" +
            "Price: " + price + "\n" +
            "Status: " + status
        );

    });

});


// Clear the demo customer session when the customer logs out.
const customerLogout = document.getElementById('customerLogout');
if (customerLogout) {
  customerLogout.addEventListener('click', function () {
    localStorage.removeItem('neomartCustomerSession');
  });
}
