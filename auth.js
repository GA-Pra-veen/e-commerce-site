// NeoMart customer authentication for a front-end class project.
// Demo only: Local Storage is not secure and is not shared between devices.
const USERS_KEY = 'neomartCustomers';
const getUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); } catch { return []; } };
const setMessage = (id, message, success = false) => { const el = document.getElementById(id); if (el) { el.textContent = message; el.style.color = success ? '#16803c' : '#dc2626'; } };
document.querySelectorAll('[data-toggle]').forEach(button => button.addEventListener('click', () => {
  const input = document.getElementById(button.dataset.toggle);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
  button.textContent = input.type === 'password' ? 'Show' : 'Hide';
}));
const registerForm = document.getElementById('customerRegisterForm');
if (registerForm) registerForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  const email = document.getElementById('registerEmail').value.trim().toLowerCase();
  const phone = document.getElementById('phoneNumber').value.trim();
  const password = document.getElementById('registerPassword').value;
  const confirm = document.getElementById('confirmPassword').value;
  if (password.length < 6) return setMessage('registerMessage', 'Password must contain at least 6 characters.');
  if (password !== confirm) return setMessage('registerMessage', 'Passwords do not match.');
  const users = getUsers();
  if (users.some(user => user.email === email)) return setMessage('registerMessage', 'An account with this email already exists. Please login.');
  users.push({ name, email, phone, password, createdAt: new Date().toISOString() });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  setMessage('registerMessage', 'Account created successfully. Redirecting to login...', true);
  registerForm.reset();
  setTimeout(() => { window.location.href = 'login.html'; }, 900);
});
const loginForm = document.getElementById('customerLoginForm');
if (loginForm) loginForm.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const user = getUsers().find(item => item.email === email && item.password === password);
  if (!user) return setMessage('loginMessage', 'Incorrect email or password. Please try again.');
  localStorage.setItem('neomartCustomerSession', JSON.stringify({ name: user.name, email: user.email, loggedInAt: new Date().toISOString() }));
  setMessage('loginMessage', `Welcome, ${user.name}! Redirecting to NeoMart...`, true);
  setTimeout(() => { window.location.href = 'index.html'; }, 700);
});
