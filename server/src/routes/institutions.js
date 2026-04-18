import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Institution from '../models/Institution.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

router.get('/', async (req, res) => {
  const search = req.query.search || '';
  const data = await Institution.find(search ? { name: new RegExp(search, 'i') } : {}).limit(20).sort({ name: 1 });
  res.json({ data });
});

router.post('/', body('name').trim().notEmpty(), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });
  const institution = await Institution.findOneAndUpdate({ name: req.body.name }, { $setOnInsert: { name: req.body.name, type: req.body.type || 'custom' } }, { upsert: true, new: true });
  res.json({ data: institution });
});

export default router;