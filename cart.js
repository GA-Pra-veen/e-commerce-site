/* cart.html JavaScript */

if ((location.pathname.split('/').pop().toLowerCase() || 'index.html') === 'cart.html') {
  (function () {
    // localStorage key: pages use the same key to share cart information.
    const cartKey = 'neomartCart';

    // Fallback stock quantities for products, identified by their product IDs.
    const stockById = {
      1: 25,
      2: 18,
      3: 10,
      4: 30,
      5: 22,
      6: 14,
      7: 12,
      8: 16,
      9: 9
    };

    // Read cart data saved in the browser.
    function getCart() {
      try {
        return JSON.parse(localStorage.getItem(cartKey) || '[]');
      } catch (error) {
        return [];
      }
    }

    // Save the updated cart, then refresh the cart page display.
    function saveCart(cart) {
      localStorage.setItem(cartKey, JSON.stringify(cart));
      renderCart();
    }

    // Update the number shown on the cart icon and the item description.
    function updateCartBadge(cart) {
      const count = cart.reduce((sum, item) => {
        return sum + Number(item.quantity || 0);
      }, 0);

      document.getElementById('cartCount').textContent = count;
      document.getElementById('itemCountText').textContent =
        `${count} item(s) in your shopping cart.`;
    }

    // Format a number as a price with two decimal places.
    function money(value) {
      return '$' + Number(value).toFixed(2);
    }

    // Increase or decrease an item's quantity without going below 1
    // or above the available stock.
    function changeQuantity(id, change) {
      const cart = getCart();
      const item = cart.find(product => Number(product.id) === Number(id));

      if (!item) {
        return;
      }

      const maxStock = Number(item.stock || stockById[item.id] || 99);

      item.quantity = Math.max(
        1,
        Math.min(maxStock, Number(item.quantity) + change)
      );

      saveCart(cart);
    }

    // Remove the selected product from the cart.
    function removeItem(id) {
      const updatedCart = getCart().filter(item => Number(item.id) !== Number(id));
      saveCart(updatedCart);
    }

    // Display all cart products and calculate the order total.
    function renderCart() {
      const cart = getCart();
      const container = document.getElementById('cartItems');

      updateCartBadge(cart);

      // If there are no products, show the empty-cart message.
      if (cart.length === 0) {
        container.innerHTML = `
          <div class="empty-cart">
            <svg width="48" height="48" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="1.5"
                 stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <a class="shop-btn" href="product_pge_updated.html">Start Shopping</a>
          </div>
        `;

        document.getElementById('summary').style.display = 'none';
        document.getElementById('subtotal').textContent = '$0.00';
        document.getElementById('total').textContent = '$0.00';
        return;
      }

      // Show the order summary when the cart contains products.
      document.getElementById('summary').style.display = 'block';

      // Create one HTML card for each product in the cart.
      container.innerHTML = cart.map(item => `
        <article class="cart-item">
          <div class="item-image">
            <img src="${item.image}" alt="${item.name}">
          </div>

          <div class="item-info">
            <h3>${item.name}</h3>
            <div class="item-price">${money(item.price)}</div>
            <div class="item-category">NeoMart Product</div>
          </div>

          <div class="item-controls">
            <div class="quantity-control">
              <button type="button" aria-label="Decrease quantity"
                      onclick="changeQuantity(${item.id}, -1)">−</button>
              <span>${item.quantity}</span>
              <button type="button" aria-label="Increase quantity"
                      onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>

            <button class="remove-btn" type="button"
                    onclick="removeItem(${item.id})">Remove</button>
          </div>
        </article>
      `).join('');

      // Subtotal = sum of (each product price × its quantity).
      const subtotal = cart.reduce((sum, item) => {
        return sum + Number(item.price) * Number(item.quantity);
      }, 0);

      document.getElementById('subtotal').textContent = money(subtotal);
      document.getElementById('total').textContent = money(subtotal);
    }

    // Refresh this page if cart data changes in another browser tab.
    window.addEventListener('storage', renderCart);

    // Display the saved cart as soon as the page loads.
    renderCart();
    window.changeQuantity = changeQuantity;
    window.removeItem = removeItem;
  })();
}
