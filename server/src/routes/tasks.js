import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Task from '../models/Task.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router(); router.use(authMiddleware);
router.get('/', async (req, res) => res.json({ data: await Task.find({ userId: req.user._id }).sort({ createdAt: -1 }) }));
router.post('/', body('title').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); res.json({ data: await Task.create({ ...req.body, userId: req.user._id }) }); });
router.patch('/:id', async (req, res) => { res.json({ data: await Task.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true }) }); });
router.delete('/:id', async (req, res) => { await Task.deleteOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: true }); });

export default router;