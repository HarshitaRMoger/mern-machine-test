export default function AgentsLeads({ agentsWithLeads }) {
  return (
    <div className="card">
      <h3>Distributed Lists (Per Agent)</h3>
      {agentsWithLeads.map((agent) => (
        <div key={agent._id} className="agent-block">
          <h4>{agent.name} ({agent.email}) — {agent.leads?.length || 0} items</h4>
          {(agent.leads?.length || 0) > 0 ? (
            <table className="table">
              <thead>
                <tr><th>FirstName</th><th>Phone</th><th>Notes</th><th>Uploaded At</th></tr>
              </thead>
              <tbody>
                {agent.leads.map((l) => (
                  <tr key={l._id}>
                    <td>{l.firstName}</td>
                    <td>{l.phone}</td>
                    <td>{l.notes}</td>
                    <td>{new Date(l.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <p>No items yet.</p>}
        </div>
      ))}
    </div>
  );
}
