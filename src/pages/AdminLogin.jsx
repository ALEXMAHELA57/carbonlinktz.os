import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

export default function AdminLogin() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const { error } = await signIn(email, password);
    setBusy(false);
    if (error) {
      setError(error.message);
      return;
    }
    navigate('/admin');
  }

  return (
    <main>
      <div className="admin-shell">
        <div className="wrap">
          <div className="admin-lock">
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Staff Access</div>
            <h3 style={{ marginTop: 12, fontSize: 19 }}>Admin Sign-In</h3>
            <p style={{ fontSize: 13, marginTop: 8, color: 'var(--gray)' }}>
              Sign in with the admin account created in your Supabase project.
            </p>
            {error && <div className="form-error">{error}</div>}
            <form onSubmit={submit}>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button className="btn btn-primary" type="submit" disabled={busy} style={{ width: '100%', justifyContent: 'center', textTransform: 'none' }}>
                {busy ? 'Signing in…' : 'Log In'}
              </button>
            </form>
            <p style={{ fontSize: 12.5, marginTop: 16 }}>
              <Link to="/" style={{ color: 'var(--brand)', fontWeight: 700 }}>← Back to website</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
