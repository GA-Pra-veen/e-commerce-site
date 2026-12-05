
// 1. NAVIGATION


const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

for (let i = 0; i < navButtons.length; i++) {

    navButtons[i].addEventListener("click", function () {

        // Get selected page ID
        let pageId = navButtons[i].getAttribute("data-page");

        // Remove active class from all pages
        for (let j = 0; j < pages.length; j++) {
            pages[j].classList.remove("active");
        }

        // Remove active class from all buttons
        for (let j = 0; j < navButtons.length; j++) {
            navButtons[j].classList.remove("active");
        }

        // Show selected page
        document.getElementById(pageId).classList.add("active");

        // Activate selected button
        navButtons[i].classList.add("active");

    });

}


// 2. ORDER FILTERING


const filterButtons = document.querySelectorAll(".filter-btn");
const orderCards = document.querySelectorAll(".order-card");
const emptyMessage = document.getElementById("emptyMessage");

for (let i = 0; i < filterButtons.length; i++) {

    filterButtons[i].addEventListener("click", function () {

        let selectedFilter = filterButtons[i].getAttribute("data-filter");

        // Remove active class from filter buttons
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }

        filterButtons[i].classList.add("active");

        let visibleCount = 0;

        // Check each order card
        for (let j = 0; j < orderCards.length; j++) {

            let orderStatus = orderCards[j].getAttribute("data-status");

            if (selectedFilter === "All" || selectedFilter === orderStatus) {

                orderCards[j].style.display = "flex";
                visibleCount++;

            } else {

                orderCards[j].style.display = "none";

            }

        }

        // Show message if no orders found
        if (visibleCount === 0) {
            emptyMessage.style.display = "block";
        } else {
            emptyMessage.style.display = "none";
        }

    });

}


// 3. GLOBAL ORDER SEARCH


const globalSearch = document.getElementById("globalSearch");

globalSearch.addEventListener("input", function () {

    let searchText = globalSearch.value.toLowerCase();

    let visibleCount = 0;

    for (let i = 0; i < orderCards.length; i++) {

        let cardText = orderCards[i].innerText.toLowerCase();

        if (cardText.includes(searchText)) {

            orderCards[i].style.display = "flex";
            visibleCount++;

        } else {

            orderCards[i].style.display = "none";

        }

    }

    if (visibleCount === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

});


// 4. ORDER DATA


const orders = [

    {
        id: "DC10245",
        name: "Wireless Earbuds",
        status: "Delivered",
        steps: 4
    },

    {
        id: "DC10244",
        name: "Sports Shoes",
        status: "Shipped",
        steps: 3
    },

    {
        id: "DC10243",
        name: "Smart Watch",
        status: "Processing",
        steps: 2
    },

    {
        id: "DC10242",
        name: "Gaming Controller",
        status: "Pending",
        steps: 1
    }

];


// 5. TRACK ORDER


function showTracking(order) {

    let result = document.getElementById("trackingResult");

    result.style.display = "block";

    document.getElementById("trackingOrderName").textContent = order.name;

    document.getElementById("trackingOrderId").textContent = "Order #" + order.id;

    document.getElementById("trackingStatus").textContent = order.status;

    // Change status color
    let statusElement = document.getElementById("trackingStatus");

    statusElement.className = "status " + order.status.toLowerCase();

    // Update tracking steps
    const steps = document.querySelectorAll(".timeline-step");

    for (let i = 0; i < steps.length; i++) {

        if (i < order.steps) {
            steps[i].classList.add("completed");
        } else {
            steps[i].classList.remove("completed");
        }

    }

}


// Track buttons
const trackButtons = document.querySelectorAll(".track-btn");

for (let i = 0; i < trackButtons.length; i++) {

    trackButtons[i].addEventListener("click", function () {

        let orderId = trackButtons[i].getAttribute("data-id");

        let selectedOrder = null;

        // Find selected order
        for (let j = 0; j < orders.length; j++) {

            if (orders[j].id === orderId) {
                selectedOrder = orders[j];
                break;
            }

        }

        if (selectedOrder !== null) {

            // Hide all pages
            for (let j = 0; j < pages.length; j++) {
                pages[j].classList.remove("active");
            }

            // Show tracking page
            document.getElementById("tracking").classList.add("active");

            // Update navigation buttons
            for (let j = 0; j < navButtons.length; j++) {

                navButtons[j].classList.remove("active");

                if (navButtons[j].getAttribute("data-page") === "tracking") {
                    navButtons[j].classList.add("active");
                }

            }

            showTracking(selectedOrder);

        }

    });

}



// 6. TRACKING SEARCH


const searchTracking = document.getElementById("searchTracking");

searchTracking.addEventListener("click", function () {

    let orderId = document.getElementById("trackingInput").value;

    orderId = orderId.trim().toUpperCase();

    let selectedOrder = null;

    // Find order using Order ID
    for (let i = 0; i < orders.length; i++) {

        if (orders[i].id === orderId) {
            selectedOrder = orders[i];
            break;
        }

    }

    if (selectedOrder !== null) {

        showTracking(selectedOrder);

    } else {

        alert("Order not found! Please check the Order ID.");

    }

});


// 7. ORDER DETAILS


const detailsButtons = document.querySelectorAll(".details-btn");

for (let i = 0; i < detailsButtons.length; i++) {

    detailsButtons[i].addEventListener("click", function () {

        let card = detailsButtons[i].closest(".order-card");

        let product = card.querySelector(".order-info h3").textContent;

        let orderId = card.querySelector(".order-info p").textContent;

        let price = card.querySelector(".price").textContent;

        let status = card.getAttribute("data-status");

        alert(
            "ORDER DETAILS\n\n" +
            product + "\n" +
            orderId + "\n" +
            price + "\n" +
            "Status: " + status
        );

    });

}


// 8. PRODUCT DATA


let products = [

    {
        name: "Wireless Earbuds",
        category: "Electronics",
        price: 24999,
        stock: 15
    },

    {
        name: "Sports Shoes",
        category: "Fashion",
        price: 32999,
        stock: 8
    },

    {
        name: "Smart Watch",
        category: "Electronics",
        price: 39999,
        stock: 12
    },

    {
        name: "Gaming Controller",
        category: "Gaming",
        price: 18999,
        stock: 5
    }

];


// 9. DISPLAY PRODUCTS


const productTable = document.getElementById("productTable");

function displayProducts() {

    productTable.innerHTML = "";

    for (let i = 0; i < products.length; i++) {

        let product = products[i];

        let row = document.createElement("tr");

        row.innerHTML =
            "<td>" + product.name + "</td>" +

            "<td>" + product.category + "</td>" +

            "<td>Rs. " + product.price.toLocaleString("en-US") + "</td>" +

            "<td class='" + (product.stock < 10 ? "low-stock" : "") + "'>" +
            product.stock +
            "</td>" +

            "<td>" +

            "<button class='table-action' onclick='editProduct(" + i + ")'>" +
            "Edit" +
            "</button>" +

            "<button class='table-action delete-action' onclick='deleteProduct(" + i + ")'>" +
            "Delete" +
            "</button>" +

            "</td>";

        productTable.appendChild(row);

    }

    document.getElementById("adminProducts").textContent = products.length;

}


// 10. SHOW PRODUCT FORM


const productForm = document.getElementById("productForm");

const addProductBtn = document.getElementById("addProductBtn");

addProductBtn.addEventListener("click", function () {

    resetProductForm();

    productForm.classList.add("show");

});


// 11. SAVE PRODUCT


const saveProduct = document.getElementById("saveProduct");

saveProduct.addEventListener("click", function () {

    let name = document.getElementById("productName").value.trim();

    let priceText = document.getElementById("productPrice").value;

    let stockText = document.getElementById("productStock").value;

    let price = Number(priceText);

    let stock = Number(stockText);

    let category = document.getElementById("productCategory").value.trim();

    let editIndex = document.getElementById("editIndex").value;


    // Check product details
    if (
        name === "" ||
        category === "" ||
        priceText === "" ||
        stockText === "" ||
        !Number.isFinite(price) ||
        !Number.isFinite(stock) ||
        price <= 0 ||
        stock < 0
    ) {

        alert("Please enter valid product details.");

        return;

    }


    // Create new product
    let newProduct = {

        name: name,
        category: category,
        price: price,
        stock: stock

    };


    // Add or update product
    if (editIndex === "") {

        products.push(newProduct);

        alert("Product added successfully!");

    } else {

        products[Number(editIndex)] = newProduct;

        alert("Product updated successfully!");

    }


    displayProducts();

    resetProductForm();

});


// 12. EDIT PRODUCT


function editProduct(index) {

    let product = products[index];

    document.getElementById("productName").value = product.name;

    document.getElementById("productPrice").value = product.price;

    document.getElementById("productStock").value = product.stock;

    document.getElementById("productCategory").value = product.category;

    document.getElementById("editIndex").value = index;

    document.getElementById("formTitle").textContent = "Edit Product";

    productForm.classList.add("show");

}


// 13. DELETE PRODUCT


function deleteProduct(index) {

    let confirmDelete = confirm("Are you sure you want to delete this product?");

    if (confirmDelete === true) {

        products.splice(index, 1);

        displayProducts();

        alert("Product deleted successfully!");

    }

}


// 14. RESET PRODUCT FORM


function resetProductForm() {

    document.getElementById("productName").value = "";

    document.getElementById("productPrice").value = "";

    document.getElementById("productStock").value = "";

    document.getElementById("productCategory").value = "";

    document.getElementById("editIndex").value = "";

    document.getElementById("formTitle").textContent = "Add New Product";

    productForm.classList.remove("show");

}


// 15. CANCEL BUTTON

const cancelProduct = document.getElementById("cancelProduct");

cancelProduct.addEventListener("click", function () {

    resetProductForm();

});


// 16. START WEBSITE


// Display products when website loads
displayProducts();

// Show tracking result section
document.getElementById("trackingResult").style.display = "block";
