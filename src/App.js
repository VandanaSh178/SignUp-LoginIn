import { useState } from 'react';
import './App.css';

function App() {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const isSignup = mode === 'signup';

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setStatus('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const email = form.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 8) {
      setStatus('Password must contain at least 8 characters.');
      return;
    }
    if (isSignup && !form.name.trim()) {
      setStatus('Please enter your name.');
      return;
    }
    setStatus(isSignup
      ? 'Form validated. Connect a secure authentication backend to create an account.'
      : 'Form validated. Connect a secure authentication backend to sign in.');
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStatus('');
    setShowPassword(false);
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <p className="eyebrow">WELCOME</p>
        <h1 id="auth-title">{isSignup ? 'Create your account' : 'Welcome back'}</h1>
        <p className="subtitle">{isSignup ? 'Sign up to get started.' : 'Sign in to continue.'}</p>

        <div className="mode-switch" role="group" aria-label="Choose form">
          <button type="button" className={mode === 'login' ? 'active' : ''}
            aria-pressed={mode === 'login'} onClick={() => switchMode('login')}>Login</button>
          <button type="button" className={isSignup ? 'active' : ''}
            aria-pressed={isSignup} onClick={() => switchMode('signup')}>Sign Up</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <label>
              Full name
              <input name="name" value={form.name} onChange={handleChange}
                autoComplete="name" placeholder="Your name" required />
            </label>
          )}
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={handleChange}
              autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <span className="password-field">
              <input name="password" type={showPassword ? 'text' : 'password'}
                value={form.password} onChange={handleChange}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                minLength="8" placeholder="At least 8 characters" required />
              <button className="show-password" type="button"
                aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </span>
          </label>
          <button className="submit-button" type="submit">
            {isSignup ? 'Create account' : 'Sign in'}
          </button>
          <p className="status" role="status" aria-live="polite">{status}</p>
        </form>
        <p className="demo-note">Demo interface only — no credentials are stored or sent.</p>
      </section>
    </main>
  );
}

export default App;
