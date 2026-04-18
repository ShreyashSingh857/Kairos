import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import Subject from '../models/Subject.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router(); router.use(authMiddleware);
router.get('/', async (req, res) => res.json({ data: await Subject.find({ userId: req.user._id }).sort({ createdAt: -1 }) }));
router.post('/', body('name').trim().notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); res.json({ data: await Subject.create({ ...req.body, userId: req.user._id }) }); });
router.delete('/:id', async (req, res) => { await Subject.deleteOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: true }); });
router.post('/:id/attendance', body('status').notEmpty(), async (req, res) => { const s = await Subject.findOne({ _id: req.params.id, userId: req.user._id }); if (!s) return res.status(404).json({ error: 'Not found' }); s.attendanceLogs.push({ status: req.body.status, date: req.body.date || new Date().toISOString().slice(0, 10) }); await s.save(); res.json({ data: s }); });
router.patch('/:id/attendance/:logId', body('status').notEmpty(), async (req, res) => { const s = await Subject.findOne({ _id: req.params.id, userId: req.user._id }); const log = s?.attendanceLogs.id(req.params.logId); if (!log) return res.status(404).json({ error: 'Not found' }); log.status = req.body.status; await s.save(); res.json({ data: s }); });
router.delete('/:id/attendance/:logId', async (req, res) => { const s = await Subject.findOne({ _id: req.params.id, userId: req.user._id }); s.attendanceLogs.id(req.params.logId)?.deleteOne(); await s.save(); res.json({ data: true }); });
router.get('/:id/chapters', async (req, res) => { const s = await Subject.findOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: s?.chapters || [] }); });
router.post('/:id/chapters', body('title').notEmpty(), async (req, res) => { const s = await Subject.findOne({ _id: req.params.id, userId: req.user._id }); s.chapters.push({ title: req.body.title, status: 'todo', revisionCount: 0 }); await s.save(); res.json({ data: s.chapters.at(-1) }); });
router.patch('/:id/chapters/:chapterId', body('status').notEmpty(), async (req, res) => { const s = await Subject.findOne({ _id: req.params.id, userId: req.user._id }); const ch = s?.chapters.id(req.params.chapterId); if (!ch) return res.status(404).json({ error: 'Not found' }); ch.status = req.body.status; await s.save(); res.json({ data: ch }); });
router.delete('/:id/chapters/:chapterId', async (req, res) => { const s = await Subject.findOne({ _id: req.params.id, userId: req.user._id }); s.chapters.id(req.params.chapterId)?.deleteOne(); await s.save(); res.json({ data: true }); });

export default router;