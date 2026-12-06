/* login.html form submission */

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
