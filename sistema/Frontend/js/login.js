import { login, redirectIfAuthenticated } from './auth.js';
import { ApiError } from './api.js';
import { icon } from './icons.js';
import { applyFieldErrors, clearFieldErrors, setButtonLoading, toast } from './components.js';
import { pagesHref } from './utils.js';

const form = document.getElementById('login-form');
const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggle-password');
const alertBox = document.getElementById('login-alert');

redirectIfAuthenticated();

if (toggleBtn) toggleBtn.innerHTML = icon('eye');

toggleBtn?.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  toggleBtn.setAttribute('aria-label', isHidden ? 'Esconder palavra-passe' : 'Mostrar palavra-passe');
  toggleBtn.innerHTML = isHidden ? icon('eyeOff') : icon('eye');
});

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFieldErrors(form);
  alertBox?.classList.add('hidden');
  alertBox.textContent = '';

  const username = form.username.value.trim();
  const password = form.password.value;
  const errors = [];

  if (!username) errors.push({ field: 'username', message: 'Indique o nome de utilizador.' });
  if (!password) errors.push({ field: 'password', message: 'Indique a palavra-passe.' });

  if (errors.length) {
    applyFieldErrors(form, errors);
    return;
  }

  const submitBtn = form.querySelector('[type="submit"]');
  setButtonLoading(submitBtn, true, 'A entrar…');

  try {
    await login(username, password);
    toast('Sessão iniciada com sucesso.', { type: 'success' });
    window.location.href = pagesHref('dashboard.html');
  } catch (err) {
    const message = err instanceof ApiError
      ? err.message
      : 'Não foi possível autenticar.';
    if (alertBox) {
      alertBox.textContent = message;
      alertBox.classList.remove('hidden');
    }
    if (err?.errors?.length) applyFieldErrors(form, err.errors);
    toast(message, { type: 'error' });
  } finally {
    setButtonLoading(submitBtn, false);
  }
});
