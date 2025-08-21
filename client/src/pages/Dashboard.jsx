import { useEffect, useState } from 'react';
import { apiFetch } from '../api';
import AddAgentForm from '../components/AddAgentForm';
import UploadForm from '../components/UploadForm';
import AgentList from '../components/AgentList';
import AgentsLeads from '../components/AgentsLeads';

export default function Dashboard({ token, onLogout }) {
  const [agents, setAgents] = useState([]);
  const [agentsWithLeads, setAgentsWithLeads] = useState([]);
  const [msg, setMsg] = useState('');

  const load = async () => {
    try {
      const [a, awl] = await Promise.all([
        apiFetch('/api/agents', { token }),
        apiFetch('/api/agents/leads', { token })
      ]);
      setAgents(a);
      setAgentsWithLeads(awl);
    } catch (err) {
      setMsg(err.message);
    }
  };

  useEffect(() => { load(); }, []); // load once

  return (
    <div className="container">
      <header className="header">
        <h2>Dashboard</h2>
        <button onClick={onLogout}>Logout</button>
      </header>

      {msg && <p className="msg error">{msg}</p>}

      <div className="grid">
        <AddAgentForm token={token} onCreated={load} />
        <UploadForm token={token} onUploaded={load} />
      </div>

      <AgentList agents={agents} />
      <AgentsLeads agentsWithLeads={agentsWithLeads} />
    </div>
  );
}
