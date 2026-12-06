/* NeoMart Admin Panel JavaScript */
if (localStorage.getItem('adminLoggedIn') !== 'true') {
  window.location.replace('admin-login.html');
} else {
  const logoutButton = document.getElementById('adminLogout');
  if (logoutButton) logoutButton.addEventListener('click', function (event) {
    event.preventDefault();
    localStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin-login.html';
  });

  // Product data is shared with the customer-facing NeoMart pages.
  let products = window.NeoMartProducts.getProducts();
  const productsTable = document.getElementById('productsTable');
  const productForm = document.getElementById('productForm');
  const showFormButton = document.getElementById('showForm');
  const saveProductButton = document.getElementById('saveProduct');
  const cancelFormButton = document.getElementById('cancelForm');
  let editingProductId = null;

  function field(id) { return document.getElementById(id); }
  function value(id) { return field(id) ? field(id).value.trim() : ''; }
  function setValue(id, val) { if (field(id)) field(id).value = val ?? ''; }
  function saveProducts() {
    window.NeoMartProducts.saveProducts(products);
    updateProductStatistics();
    updateDashboardStats();
  }
  function clearForm() {
    ['productName','productPrice','productStock','productCategory','productIcon','productImage','productDescription']
      .forEach(id => setValue(id, ''));
  }
  function closeForm() {
    if (productForm) productForm.classList.remove('show');
    clearForm(); editingProductId = null;
  }
  if (showFormButton && productForm) showFormButton.addEventListener('click', function () {
    editingProductId = null; clearForm();
    if (field('formTitle')) field('formTitle').textContent = 'Add New Product';
    productForm.classList.add('show');
  });
  if (cancelFormButton) cancelFormButton.addEventListener('click', closeForm);

  if (saveProductButton) saveProductButton.addEventListener('click', function () {
    const name = value('productName');
    const price = Number(value('productPrice'));
    const stock = Number(value('productStock'));
    const category = value('productCategory');
    const icon = value('productIcon') || '📦';
    const image = value('productImage');
    const description = value('productDescription');
    if (!name || !category || value('productPrice') === '' || value('productStock') === '' ||
        !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      alert('Please enter a product name, category, valid price and whole-number stock quantity.');
      return;
    }
    if (image && !/^https?:\/\//i.test(image)) {
      alert('Please enter a valid image URL starting with http:// or https://.');
      return;
    }
    if (editingProductId !== null) {
      const product = products.find(item => Number(item.id) === Number(editingProductId));
      if (product) Object.assign(product, { name, price, stock, category, icon, image: image || product.image || '', description });
    } else {
      products.push({ id: Date.now(), name, price, stock, category, icon, image, description,
        rating: 4.5, stars: 4, liked: false, page: Math.ceil(products.length / 6) || 1 });
    }
    saveProducts(); renderProducts(); closeForm(); alert('Product saved successfully.');
  });

  function renderProducts(searchText = '') {
    if (!productsTable) return;
    productsTable.innerHTML = '';
    const visible = products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(searchText.toLowerCase()));
    if (!visible.length) {
      const row = document.createElement('tr'); const cell = document.createElement('td');
      cell.colSpan = 5; cell.textContent = 'No products found.'; row.appendChild(cell); productsTable.appendChild(row);
    }
    visible.forEach(product => {
      const row = document.createElement('tr');
      const productCell = document.createElement('td'); productCell.textContent = `${product.icon || '📦'} ${product.name}`;
      const categoryCell = document.createElement('td'); categoryCell.textContent = product.category;
      const priceCell = document.createElement('td'); priceCell.textContent = `$${Number(product.price).toFixed(2)}`;
      const stockCell = document.createElement('td'); stockCell.textContent = product.stock;
      if (Number(product.stock) < 5) stockCell.classList.add('low-stock');
      const actionsCell = document.createElement('td');
      const editButton = document.createElement('button'); editButton.className = 'table-action'; editButton.textContent = 'Edit';
      editButton.addEventListener('click', () => editProduct(product.id));
      const deleteButton = document.createElement('button'); deleteButton.className = 'table-action delete-action'; deleteButton.textContent = 'Delete';
      deleteButton.addEventListener('click', () => deleteProduct(product.id));
      actionsCell.append(editButton, deleteButton); row.append(productCell, categoryCell, priceCell, stockCell, actionsCell);
      productsTable.appendChild(row);
    });
    updateProductStatistics();
  }
  function editProduct(id) {
    const product = products.find(item => Number(item.id) === Number(id)); if (!product) return;
    editingProductId = product.id;
    setValue('productName', product.name); setValue('productPrice', product.price);
    setValue('productStock', product.stock); setValue('productCategory', product.category);
    setValue('productIcon', product.icon); setValue('productImage', product.image);
    setValue('productDescription', product.description);
    if (field('formTitle')) field('formTitle').textContent = 'Edit Product';
    if (productForm) productForm.classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    products = products.filter(product => Number(product.id) !== Number(id));
    saveProducts(); renderProducts(value('productSearch'));
  }
  function updateProductStatistics() {
    if (field('productCount')) field('productCount').textContent = products.length;
    if (field('availableCount')) field('availableCount').textContent = products.filter(p => Number(p.stock) > 0).length;
    if (field('totalProducts')) field('totalProducts').textContent = products.length;
  }
  function updateDashboardStats() {
    const rows = document.querySelectorAll('#adminOrdersTable tr');
    let pending = 0, revenue = 0;
    rows.forEach(row => {
      const status = row.children[3]?.textContent.trim();
      if (status === 'Pending') pending++;
      const price = Number((row.children[2]?.textContent || '').replace(/[^\d.]/g, ''));
      if (Number.isFinite(price)) revenue += price;
    });
    if (field('pendingOrders')) field('pendingOrders').textContent = pending;
    if (field('totalRevenue')) field('totalRevenue').textContent = '$' + revenue.toFixed(2);
    if (field('totalOrders')) field('totalOrders').textContent = rows.length;
  }
  const productSearch = field('productSearch');
  if (productSearch) productSearch.addEventListener('input', () => renderProducts(productSearch.value));
  renderProducts(); updateDashboardStats();

  // The starter dashboard includes sample orders. Their status changes persist in this browser.
  let savedStatuses = {};
  try { savedStatuses = JSON.parse(localStorage.getItem('neomartOrderStatuses') || '{}'); } catch (error) {}
  document.querySelectorAll('.status-select').forEach(select => {
    const id = select.dataset.id;
    if (savedStatuses[id]) select.value = savedStatuses[id];
    const row = select.closest('tr');
    if (row && row.children[3]) row.children[3].innerHTML = `<span class="status ${select.value.toLowerCase()}">${select.value}</span>`;
    select.addEventListener('change', function () {
      savedStatuses[id] = select.value;
      localStorage.setItem('neomartOrderStatuses', JSON.stringify(savedStatuses));
      if (row && row.children[3]) row.children[3].innerHTML = `<span class="status ${select.value.toLowerCase()}">${select.value}</span>`;
      updateDashboardStats();
      alert('Order status updated successfully.');
    });
  });
}
