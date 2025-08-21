import { useState } from 'react';
import { apiFetch } from '../api';

export default function UploadForm({ token, onUploaded }) {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [summary, setSummary] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    if (!file) return setMsg('Please choose a file');

    const formData = new FormData();
    formData.append('file', file);
    try {
      const data = await apiFetch('/api/upload', { method: 'POST', body: formData, token, isFile: true });
      setSummary(data);
      onUploaded?.();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="card">
      <h3>Upload & Distribute List</h3>
      <form onSubmit={handleSubmit} className="form">
        <input type="file" accept=".csv,.xlsx,.xls" onChange={(e) => setFile(e.target.files[0])} />
        <button>Upload</button>
      </form>
      {msg && <p className="msg error">{msg}</p>}
      {summary && (
        <div className="summary">
          <p>Total valid rows: <b>{summary.total}</b></p>
          <ul>
            {summary.perAgent.map((a) => (
              <li key={a.agentId}>
                {a.agentName}: <b>{a.count}</b>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
