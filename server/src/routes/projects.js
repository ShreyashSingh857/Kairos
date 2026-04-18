import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router(); router.use(authMiddleware);
router.get('/', async (req, res) => res.json({ data: await Project.find({ $or: [{ userId: req.user._id }, { 'members.userId': req.user._id }] }).sort({ createdAt: -1 }) }));
router.post('/', body('title').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); res.json({ data: await Project.create({ ...req.body, userId: req.user._id }) }); });
router.delete('/:id', async (req, res) => { await Project.deleteOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: true }); });
router.post('/:id/milestones', body('title').notEmpty(), async (req, res) => { const p = await Project.findOne({ _id: req.params.id, userId: req.user._id }); p.milestones.push({ title: req.body.title, status: 'todo', dueDate: req.body.dueDate }); await p.save(); res.json({ data: p.milestones.at(-1) }); });
router.patch('/:id/milestones/:mid', body('status').notEmpty(), async (req, res) => { const p = await Project.findOne({ _id: req.params.id, userId: req.user._id }); const m = p?.milestones.id(req.params.mid); if (!m) return res.status(404).json({ error: 'Not found' }); Object.assign(m, req.body); await p.save(); res.json({ data: m }); });
router.delete('/:id/milestones/:mid', async (req, res) => { const p = await Project.findOne({ _id: req.params.id, userId: req.user._id }); p.milestones.id(req.params.mid)?.deleteOne(); await p.save(); res.json({ data: true }); });
router.post('/:id/members', body('userId').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); const p = await Project.findOne({ _id: req.params.id, userId: req.user._id }); p.members.push({ userId: req.body.userId, role: req.body.role || 'editor' }); await p.save(); res.json({ data: p }); });
router.get('/search-users', async (req, res) => { const q = req.query.q || ''; const data = await User.find(q ? { fullName: new RegExp(q, 'i') } : {}).select('_id fullName avatarUrl username').limit(5); res.json({ data }); });

export default router;