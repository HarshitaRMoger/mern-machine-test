import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createAgent, listAgents, getAgentsWithLeads } from '../controllers/agentController.js';

const router = Router();

router.post('/', auth, createAgent);
router.get('/', auth, listAgents);
router.get('/leads', auth, getAgentsWithLeads);

export default router;
