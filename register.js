/* register.html form submission */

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
