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
