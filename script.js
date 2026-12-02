  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const statusEl = document.getElementById('status');
  const submitBtn = document.getElementById('submitBtn');
  const toggle = document.getElementById('toggle');

  // Demo credentials. In a real app, check these on a server instead.
  const DEMO_USER = { email: 'demo@example.com', password: 'password123' };

  toggle.addEventListener('click', () => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    toggle.textContent = show ? 'Hide' : 'Show';
    toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });

  function setError(input, el, msg) {
    el.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    let ok = true;
    const v = email.value.trim();
    if (!v) { setError(email, emailError, 'Enter your email address.'); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { setError(email, emailError, 'Enter a valid email, like name@company.com.'); ok = false; }
    else setError(email, emailError, '');

    if (!password.value) { setError(password, passwordError, 'Enter your password.'); ok = false; }
    else if (password.value.length < 6) { setError(password, passwordError, 'Password must be at least 6 characters.'); ok = false; }
    else setError(password, passwordError, '');
    return ok;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'status';
    if (!validate()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in…';

    setTimeout(() => {
      const match = email.value.trim().toLowerCase() === DEMO_USER.email && password.value === DEMO_USER.password;
      statusEl.textContent = match ? 'Signed in. Redirecting…' : 'Email or password is incorrect. Check your details and try again.';
      statusEl.className = 'status ' + (match ? 'ok' : 'bad');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign in';
    }, 800);
  });