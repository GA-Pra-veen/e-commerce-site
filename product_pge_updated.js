
if ((location.pathname.split('/').pop().toLowerCase() || 'index.html') === 'product_pge_updated.html') {
  (function () {
    const products = window.NeoMartProducts.getProducts().map((p) => ({ rating: 4.5, stars: 4, liked: false, page: 1, ...p }));

    let selectedCategory = "All Categories";
    let selectedPrice = null;
    let minRating = 0;
    let searchQuery = "";
    let sortBy = "popularity";
    let currentPage = 1;
    let showOnlyLiked = false;

    function renderStars(filledCount, size = 14) {
      let html = '';
      for (let i = 1; i <= 5; i++) {
        const color = i <= filledCount ? '#f5b935' : '#d4d6e0';
        html += `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>`;
      }
      return html;
    }

    document.querySelectorAll('.stars-inline').forEach(el => {
      const count = parseInt(el.getAttribute('data-filled'), 10);
      el.innerHTML = renderStars(count, 15);
    });

    function renderProducts() {
      const grid = document.getElementById('productGrid');

      let filtered = products.filter(item => {
        if (selectedCategory !== "All Categories" && item.category !== selectedCategory) {
          return false;
        }
        if (selectedPrice) {
          if (selectedPrice === "0-50" && !(item.price >= 0 && item.price <= 50)) return false;
          if (selectedPrice === "50-100" && !(item.price > 50 && item.price <= 100)) return false;
          if (selectedPrice === "100-200" && !(item.price > 100 && item.price <= 200)) return false;
          if (selectedPrice === "200+" && !(item.price > 200)) return false;
        }
        if (minRating > 0 && item.rating < minRating) {
          return false;
        }
        if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
          return false;
        }
        if (showOnlyLiked && !item.liked) {
          return false;
        }
        return true;
      });

      if (sortBy === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortBy === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sortBy === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
      }

      const perPage = 6;
      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      currentPage = Math.min(currentPage, totalPages);
      const startIndex = (currentPage - 1) * perPage;
      const paginatedItems = filtered.slice(startIndex, startIndex + perPage);

      if (paginatedItems.length === 0) {
        grid.innerHTML = `<div class="no-results">No products found matching your filters.</div>`;
        updatePaginationUI(totalPages);
        return;
      }

      grid.innerHTML = paginatedItems.map(product => `
        <div class="product-card" role="link" tabindex="0"
             aria-label="View ${product.name} details"
             onclick="openProductDetails(${product.id})"
             onkeydown="if(event.key==='Enter' || event.key===' ') { event.preventDefault(); openProductDetails(${product.id}); }">
          <div class="product-img-wrap">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <button class="card-heart ${product.liked ? 'liked' : ''}" onclick="event.stopPropagation(); toggleLike(${product.id})" aria-label="Add to wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
          <div class="product-name">${product.name}</div>
          <div class="product-price">$${product.price.toFixed(2)}</div>
          <div class="product-rating">
            <div class="stars-inline">${renderStars(product.stars, 14)}</div>
            <span>${product.rating.toFixed(1)} rating)</span>
          </div>
        </div>
      `).join('');

      updatePaginationUI(totalPages);
    }

    function openProductDetails(id) {
      window.location.href = `product-details.html?id=${id}`;
    }

    function toggleLike(id) {
      const product = products.find(p => p.id === id);
      if (product) {
        product.liked = !product.liked;
        renderProducts();
      }
    }

    document.querySelectorAll('#categoryList .filter-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('#categoryList .filter-item').forEach(el => el.classList.remove('active'));
        item.classList.add('active');
        selectedCategory = item.getAttribute('data-category');
        currentPage = 1;
        renderProducts();
      });
    });

    document.querySelectorAll('#priceList .filter-item').forEach(item => {
      item.addEventListener('click', () => {
        const val = item.getAttribute('data-price');
        if (selectedPrice === val) {
          item.classList.remove('active');
          selectedPrice = null;
        } else {
          document.querySelectorAll('#priceList .filter-item').forEach(el => el.classList.remove('active'));
          item.classList.add('active');
          selectedPrice = val;
        }
        currentPage = 1;
        renderProducts();
      });
    });

    document.querySelectorAll('#ratingList .rating-row').forEach(row => {
      row.addEventListener('click', () => {
        const val = parseFloat(row.getAttribute('data-rating'));
        if (row.classList.contains('active')) {
          row.classList.remove('active');
          minRating = 0;
        } else {
          document.querySelectorAll('#ratingList .rating-row').forEach(el => el.classList.remove('active'));
          row.classList.add('active');
          minRating = val;
        }
        currentPage = 1;
        renderProducts();
      });
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      currentPage = 1;
      renderProducts();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      sortBy = e.target.value;
      renderProducts();
    });

    const headerWishlistBtn = document.getElementById('headerWishlistBtn');
    if (headerWishlistBtn) {
      headerWishlistBtn.addEventListener('click', () => {
        showOnlyLiked = !showOnlyLiked;
        currentPage = 1;
        renderProducts();
      });
    }

    function updatePaginationUI(totalPages = Math.max(1, Math.ceil(products.length / 6))) {
      document.querySelectorAll('.page-btn').forEach(btn => {
        const pageNumber = parseInt(btn.getAttribute('data-page'), 10);
        btn.hidden = pageNumber > totalPages;
        btn.classList.toggle('active', pageNumber === currentPage);
      });
      document.getElementById('prevPage').classList.toggle('disabled', currentPage === 1);
      document.getElementById('nextPage').classList.toggle('disabled', currentPage >= totalPages);
    }

    document.querySelectorAll('.page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const requestedPage = parseInt(btn.getAttribute('data-page'), 10);
        if (!Number.isFinite(requestedPage) || requestedPage < 1 || requestedPage > Math.max(1, Math.ceil(products.length / 6))) return;
        currentPage = requestedPage;
        renderProducts();
      });
    });

    document.getElementById('prevPage').addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderProducts();
      }
    });

    document.getElementById('nextPage').addEventListener('click', () => {
      if (currentPage < Math.max(1, Math.ceil(products.length / 6))) {
        currentPage++;
        renderProducts();
      }
    });

    function updateCartCount() {
      const cart = JSON.parse(localStorage.getItem('neomartCart') || '[]');
      const count = cart.reduce((total, item) => total + Number(item.quantity || 0), 0);
      const badge = document.getElementById('cartCount');
      if (badge) badge.textContent = count;
    }
    window.addEventListener('storage', updateCartCount);
    updateCartCount();

    renderProducts();
    window.openProductDetails = openProductDetails;
    window.toggleLike = toggleLike;
  })();
}
