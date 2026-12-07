
if ((location.pathname.split('/').pop().toLowerCase() || 'index.html') === 'product-details.html') {
  (function () {
    const products = window.NeoMartProducts.getProducts().map((p) => ({ rating: 4.5, stars: 4, liked: false, page: 1, ...p }));
    function updateCartCount() {
      const cart = JSON.parse(localStorage.getItem('neomartCart') || '[]');

      const totalItems = cart.reduce((total, item) => {
        return total + Number(item.quantity || 0);
      }, 0);

      document.getElementById('cartCount').textContent = totalItems;
    }
    updateCartCount();
    window.addEventListener('storage', updateCartCount);

    const productId = Number(new URLSearchParams(window.location.search).get('id'));

    const product = products.find(item => item.id === productId);
    const details = document.getElementById('details');

    if (!product) {
      details.innerHTML = `
        <div class="not-found">
          <h2>Product not found</h2>
          <p>Please return to the products page and select an item.</p>
        </div>
      `;
    } else {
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

      document.getElementById('addToCart').addEventListener('click', () => {
        const quantityInput = document.getElementById('quantity');
        const quantity = Number(quantityInput.value);
        const message = document.getElementById('message');

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) {
          message.textContent = `Please enter a quantity from 1 to ${product.stock}.`;
          return;
        }

        const cart = JSON.parse(localStorage.getItem('neomartCart') || '[]');

        const existing = cart.find(item => item.id === product.id);

        if (existing) {
          existing.quantity = Math.min(product.stock, existing.quantity + quantity);
        } else {
          cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            stock: product.stock
          });
        }

        localStorage.setItem('neomartCart', JSON.stringify(cart));
        updateCartCount();

        message.textContent = 'Added to cart successfully!';
      });
    }
  })();
}
