import express from 'express';
import { reportIncident, getIncidents } from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, reportIncident);
router.get('/', getIncidents);

export default router;
