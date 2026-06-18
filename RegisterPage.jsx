import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="stamp text-amber">ledger</span>
          <h1 className="font-display text-3xl mt-3 text-ink">Open a ledger</h1>
          <p className="text-ink-soft text-sm mt-1">Create an account to start tracking tasks.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white/60 border border-hairline rounded-md p-6 space-y-4">
          {error && <p className="text-terracotta text-sm font-mono">{error}</p>}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wide text-ink-soft mb-1">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-hairline rounded px-3 py-2 bg-paper focus:outline-none focus:ring-2 focus:ring-amber/50"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wide text-ink-soft mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-hairline rounded px-3 py-2 bg-paper focus:outline-none focus:ring-2 focus:ring-amber/50"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wide text-ink-soft mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border border-hairline rounded px-3 py-2 bg-paper focus:outline-none focus:ring-2 focus:ring-amber/50"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-paper rounded py-2 font-medium hover:bg-amber transition-colors disabled:opacity-60"
          >
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="text-center text-sm text-ink-soft mt-4">
          Already have an account? <Link to="/login" className="text-amber underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
