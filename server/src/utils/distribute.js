// Distribute items in round-robin order among exactly 5 agents
export const roundRobinDistribute = (items, agentIds) => {
  const n = agentIds.length;
  const result = new Map(agentIds.map(id => [id.toString(), []]));
  items.forEach((item, idx) => {
    const agentId = agentIds[idx % n].toString();
    result.get(agentId).push(item);
  });
  return result;
};
