/* Admin dashboard totals and order status */
if (localStorage.getItem('adminLoggedIn') === 'true') {
  function field(id) { return document.getElementById(id); }
  const products = window.NeoMartProducts.getProducts();
  if (field('totalProducts')) field('totalProducts').textContent = products.length;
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
  updateDashboardStats();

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
