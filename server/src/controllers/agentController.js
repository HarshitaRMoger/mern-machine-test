import bcrypt from 'bcryptjs';
import Agent from '../models/Agent.js';

export const createAgent = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password)
      return res.status(400).json({ message: 'All fields are required' });

    const exists = await Agent.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: 'Agent email already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const agent = await Agent.create({
      name,
      email: email.toLowerCase(),
      phone,
      passwordHash
    });
    res.status(201).json(agent);
  } catch (err) {
    console.error('Create agent error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const listAgents = async (req, res) => {
  try {
    const agents = await Agent.find().sort({ createdAt: 1 });
    res.json(agents);
  } catch (err) {
    console.error('List agents error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getAgentsWithLeads = async (req, res) => {
  try {
    const agents = await Agent.find().populate('leads').sort({ createdAt: 1 });
    res.json(agents);
  } catch (err) {
    console.error('Agents+Leads error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
