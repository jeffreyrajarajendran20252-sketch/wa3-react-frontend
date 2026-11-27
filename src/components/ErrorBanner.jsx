import { useState } from 'react';
import { api, getStoredToken, setStoredToken } from '../api/client';

export default function ErrorBanner({ message, onRetry }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    try {
      const data =
        mode === 'register'
          ? await api.register({ username, email, password })
          : await api.login({ username, password });
      if (data.token) {
        setStoredToken(data.token);
        if (onRetry) onRetry();
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="error-box" role="alert">
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <strong>API Notice</strong>
            <p>{message}</p>
          </div>
          {onRetry && (
            <button type="button" className="btn btn-secondary" onClick={onRetry}>
              Retry
            </button>
          )}
        </div>

        {!getStoredToken() && (
          <form onSubmit={handleAuth} className="token-bar">
            <select value={mode} onChange={(e) => setMode(e.target.value)} style={{ padding: '0.45rem', borderRadius: '6px' }}>
              <option value="login">Login</option>
              <option value="register">Register</option>
            </select>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
            />
            {mode === 'register' && (
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
              />
            )}
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 chars)"
              required
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Authenticating...' : mode === 'register' ? 'Register & Connect' : 'Login & Connect'}
            </button>
          </form>
        )}
        {authError && <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>{authError}</p>}
      </div>
    </div>
  );
}
