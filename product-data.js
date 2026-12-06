/* Shared NeoMart product data. Admin and customer pages use the same Local Storage key. */
(function () {
  const STORAGE_KEY = 'neomartProducts';
  const defaultProducts = [
      {
        id: 1,
        name: "Wireless Earbuds Pro",
        category: "Electronics",
        description: 'Enjoy clear sound, comfortable fit and a compact charging case. Ideal for music, calls and everyday use.',
        stock: 25,
        price: 99.99,
        rating: 4.8,
        stars: 4,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 1
      },
      {
        id: 2,
        name: "Smart Fitness Watch",
        category: "Electronics",
        description: 'Track your daily activity, workouts and notifications with this smart fitness watch.',
        stock: 18,
        price: 129.99,
        rating: 4.3,
        stars: 4,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 1
      },
      {
        id: 3,
        name: "UltraBook Laptop 14",
        category: "Electronics",
        description: 'A lightweight 14-inch laptop designed for study, work and everyday productivity.',
        stock: 10,
        price: 899.99,
        rating: 4.8,
        stars: 4,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 1
      },
      {
        id: 4,
        name: "Running Sport Sneakers",
        category: "Sports & Outdoors",
        description: 'Comfortable sport sneakers suitable for running, walking and daily activities.',
        stock: 30,
        price: 79.99,
        rating: 4.8,
        stars: 4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 1
      },
      {
        id: 5,
        name: "Minimalist Travel Backpack",
        category: "Fashion",
        description: 'A practical travel backpack with useful storage space for your everyday essentials.',
        stock: 22,
        price: 59.99,
        rating: 3.1,
        stars: 3,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 1
      },
      {
        id: 6,
        name: "Noise Cancelling Headphones",
        category: "Electronics",
        description: 'Enjoy immersive audio with over-ear noise-cancelling headphones.',
        stock: 14,
        price: 99.99,
        rating: 4.8,
        stars: 4,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 1
      },
      // Page 2 items
      {
        id: 7,
        name: "Ceramic Table Lamp",
        category: "Home & Living",
        description: 'A minimalist table lamp that adds warm lighting to your home or workspace.',
        stock: 12,
        price: 45.00,
        rating: 4.6,
        stars: 4,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 2
      },
      {
        id: 8,
        name: "Skincare Essentials Set",
        category: "Beauty & Personal Care",
        description: 'A skincare essentials set for a simple everyday personal-care routine.',
        stock: 16,
        price: 64.99,
        rating: 4.9,
        stars: 5,
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 2
      },
      {
        id: 9,
        name: "Classic Leather Watch",
        category: "Fashion",
        description: 'A classic leather-style watch with a timeless design for everyday wear.',
        stock: 9,
        price: 149.99,
        rating: 4.5,
        stars: 4,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
        liked: false,
        page: 2
      }
    ];
  function getProducts() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (error) { console.warn('Could not read saved products:', error); }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
    return JSON.parse(JSON.stringify(defaultProducts));
  }
  function saveProducts(products) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }
  window.NeoMartProducts = { key: STORAGE_KEY, getProducts, saveProducts };
})();
