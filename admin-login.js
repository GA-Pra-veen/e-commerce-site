const adminLoginForm = document.getElementById('adminLoginForm');
const loginMessage = document.getElementById('loginMessage');
const correctUsername = 'admin';
const correctPassword = 'admin123';
if (localStorage.getItem('adminLoggedIn') === 'true') {
  window.location.replace('admin-dashboard.html');
}
if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;
    if (username === correctUsername && password === correctPassword) {
      localStorage.setItem('adminLoggedIn', 'true');
      loginMessage.textContent = 'Login successful. Opening dashboard...';
      loginMessage.style.color = '#16a34a';
      window.location.href = 'admin-dashboard.html';
    } else {
      loginMessage.textContent = 'Invalid username or password.';
      loginMessage.style.color = '#ef4444';
    }
  });
}
