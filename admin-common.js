/* Shared admin access and logout */
if (localStorage.getItem('adminLoggedIn') !== 'true') {
  window.location.replace('admin-login.html');
} else {
  const logoutButton = document.getElementById('adminLogout');
  if (logoutButton) logoutButton.addEventListener('click', function (event) {
    event.preventDefault();
    localStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin-login.html';
  });
}
