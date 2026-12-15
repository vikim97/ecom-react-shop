import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  const submit = e => {
    e.preventDefault();
    if (!login(email, password)) { setError('Wrong email or password.'); return; }
    navigate(location.state?.from || '/account', { replace: true });
  };

  return (
    <div style={{ maxWidth: 440 }}>
      <h1>Log in</h1>
      <div className="note">
        Demo accounts (no real auth): <code>admin@sandbox.test</code> / <code>admin123</code> or <code>viewer@sandbox.test</code> / <code>viewer123</code>.
        The role is sent to TrueTest as the session attribute <code>userRole</code>.
      </div>
      <form className="card" noValidate onSubmit={submit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="username" data-testid="login-email" value={email} onChange={e => setEmail(e.target.value)} />
        <label htmlFor="pw">Password</label>
        <input id="pw" type="password" autoComplete="current-password" data-testid="login-password" value={password} onChange={e => setPassword(e.target.value)} />
        <label className="inline"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} data-testid="remember" /> Remember me</label>
        <p className="err" data-testid="login-error">{error}</p>
        <button type="submit" data-testid="login-submit">Log in</button>
      </form>
    </div>
  );
}
