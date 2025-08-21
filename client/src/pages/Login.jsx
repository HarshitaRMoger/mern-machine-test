import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const data = await apiFetch('/api/auth/login', { method: 'POST', body: { email, password } });
      onLogin(data.token, data.user);
      navigate('/');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="container">
      <div className="card auth">
        <h2>Admin Login</h2>
        <form onSubmit={handleSubmit} className="form">
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button>Login</button>
        </form>
        {msg && <p className="msg error">{msg}</p>}
      </div>
    </div>
  );
}
