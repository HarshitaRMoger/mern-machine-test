import multer from 'multer';
import xlsx from 'xlsx';
import Agent from '../models/Agent.js';
import Lead from '../models/Lead.js';
import { roundRobinDistribute } from '../utils/distribute.js';

const storage = multer.memoryStorage();
const allowedExt = ['.csv', '.xlsx', '.xls'];

const fileFilter = (req, file, cb) => {
  const name = file.originalname.toLowerCase();
  const ok = allowedExt.some(ext => name.endsWith(ext));
  if (!ok) return cb(new Error('Only csv, xlsx, xls files are allowed'));
  cb(null, true);
};

export const uploadMiddleware = multer({ storage, fileFilter }).single('file');

const normalizeRow = (row) => {
  const lc = Object.fromEntries(Object.entries(row).map(([k, v]) => [String(k).toLowerCase().trim(), v]));
  const firstName = (lc['firstname'] ?? lc['first name'] ?? '').toString().trim();
  const phone = (lc['phone'] ?? '').toString().trim();
  const notes = (lc['notes'] ?? '').toString().trim();
  return { firstName, phone, notes };
};

export const uploadAndDistribute = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    // Parse CSV/XLSX/XLS
    const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    const sheet = workbook.SheetNames[0];
    const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheet], { defval: '' });

    if (!rows.length) return res.status(400).json({ message: 'Uploaded file is empty' });

    // Normalize & validate
    const leads = rows.map(normalizeRow).filter(r => r.firstName && r.phone);
    if (!leads.length) {
      return res.status(400).json({ message: 'No valid rows. Expect columns: FirstName, Phone, Notes' });
    }

    // Need exactly 5 agents
    const agents = await Agent.find().sort({ createdAt: 1 }).limit(5);
    if (agents.length < 5) return res.status(400).json({ message: 'At least 5 agents are required before uploading.' });

    const agentIds = agents.map(a => a._id);
    const map = roundRobinDistribute(leads, agentIds);

    const createdBy = req.user.id;
    const perAgentSummary = [];

    for (const agent of agents) {
      const items = map.get(agent._id.toString()) || [];
      if (items.length === 0) {
        perAgentSummary.push({ agentId: agent._id, agentName: agent.name, count: 0 });
        continue;
      }
      const docs = items.map(l => ({ ...l, agent: agent._id, uploadedBy: createdBy }));
      await Lead.insertMany(docs);
      perAgentSummary.push({ agentId: agent._id, agentName: agent.name, count: docs.length });
    }

    res.json({ total: leads.length, perAgent: perAgentSummary });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
