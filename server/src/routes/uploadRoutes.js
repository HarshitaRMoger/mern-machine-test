import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { uploadMiddleware, uploadAndDistribute } from '../controllers/uploadController.js';

const router = Router();

router.post('/', auth, uploadMiddleware, uploadAndDistribute);

export default router;
