import { useState } from 'react';
import { apiFetch } from '../api';

export default function AddAgentForm({ token, onCreated }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setMsg('');
    try {
      await apiFetch('/api/agents', { method: 'POST', body: form, token });
      setMsg('Agent created');
      setForm({ name: '', email: '', phone: '', password: '' });
      onCreated?.();
    } catch (err) {
      setMsg(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="card">
      <h3>Add Agent</h3>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="phone" placeholder="Mobile (+country code)" value={form.phone} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button disabled={loading}>{loading ? 'Saving...' : 'Create Agent'}</button>
      </form>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}
