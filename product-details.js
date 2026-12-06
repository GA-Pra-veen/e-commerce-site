/* product-details.html JavaScript */

if ((location.pathname.split('/').pop().toLowerCase() || 'index.html') === 'product-details.html') {
  (function () {
    // Product information is kept in sync with the product listing page.
    const products = window.NeoMartProducts.getProducts().map((p) => ({ rating: 4.5, stars: 4, liked: false, page: 1, ...p }));
    // Read saved cart data and update the number on the cart icon.
    function updateCartCount() {
      const cart = JSON.parse(localStorage.getItem('neomartCart') || '[]');

      const totalItems = cart.reduce((total, item) => {
        return total + Number(item.quantity || 0);
      }, 0);

      document.getElementById('cartCount').textContent = totalItems;
    }
    // Show the current cart quantity when this page opens.
    updateCartCount();
    window.addEventListener('storage', updateCartCount);

    // Read the product ID from the URL, for example product-details.html?id=2.
    const productId = Number(new URLSearchParams(window.location.search).get('id'));

    // Find the matching product from the products array.
    const product = products.find(item => item.id === productId);
    const details = document.getElementById('details');

    // If the URL has an invalid product ID, show an error message.
    if (!product) {
      details.innerHTML = `
        <div class="not-found">
          <h2>Product not found</h2>
          <p>Please return to the products page and select an item.</p>
        </div>
      `;
    } else {
      // Build the product details section using the selected product data.
      details.innerHTML = `
        <div class="detail-card">
          <div class="photo"><img src="${product.image}" alt="${product.name}"></div>
          <div class="info">
            <div class="category">${product.category}</div>
            <h1>${product.name}</h1>
            <div class="rating">★ ${product.rating.toFixed(1)} / 5</div>
            <div class="price">$${product.price.toFixed(2)}</div>
            <p class="description">${product.description}</p>
            <p class="stock" id="stockText">${product.stock > 0 ? `In stock: ${product.stock} items` : 'Currently out of stock'}</p>
            <div class="quantity-row">
              <label for="quantity">Quantity</label>
              <input id="quantity" type="number" min="1" max="${product.stock}" value="1" ${product.stock === 0 ? 'disabled' : ''}>
            </div>
            <button id="addToCart" ${product.stock === 0 ? 'disabled' : ''}>Add to Cart</button>
            <p class="message" id="message" aria-live="polite"></p>
          </div>
        </div>`;

      // Run this code when the user clicks the Add to Cart button.
      document.getElementById('addToCart').addEventListener('click', () => {
        const quantityInput = document.getElementById('quantity');
        const quantity = Number(quantityInput.value);
        const message = document.getElementById('message');

        // Check that the entered quantity is a whole number within available stock.
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) {
          message.textContent = `Please enter a quantity from 1 to ${product.stock}.`;
          return;
        }

        // Load the existing cart from localStorage.
        const cart = JSON.parse(localStorage.getItem('neomartCart') || '[]');

        // If this product is already in the cart, add to its quantity.
        const existing = cart.find(item => item.id === product.id);

        if (existing) {
          existing.quantity = Math.min(product.stock, existing.quantity + quantity);
        } else {
          // Otherwise, add this product as a new cart item.
          cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            stock: product.stock
          });
        }

        // Save the updated cart and refresh the cart icon count.
        localStorage.setItem('neomartCart', JSON.stringify(cart));
        updateCartCount();

        message.textContent = 'Added to cart successfully!';
      });
    }
  })();
}
