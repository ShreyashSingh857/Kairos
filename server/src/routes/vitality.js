import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import DailyMetric from '../models/DailyMetric.js';
import FoodLog from '../models/FoodLog.js';
import ExerciseLog from '../models/ExerciseLog.js';
import DietPlan from '../models/DietPlan.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router(); router.use(authMiddleware);
router.get('/metrics', async (req, res) => { const data = await DailyMetric.findOne({ userId: req.user._id, date: req.query.date }); res.json({ data }); });
router.put('/metrics', body('date').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); const data = await DailyMetric.findOneAndUpdate({ userId: req.user._id, date: req.body.date }, { ...req.body, userId: req.user._id }, { upsert: true, new: true, setDefaultsOnInsert: true }); res.json({ data }); });
router.get('/food-logs', async (req, res) => res.json({ data: await FoodLog.find({ userId: req.user._id, date: req.query.date }).sort({ createdAt: 1 }) }));
router.post('/food-logs', body('foodName').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); res.json({ data: await FoodLog.create({ ...req.body, userId: req.user._id }) }); });
router.delete('/food-logs/:id', async (req, res) => { await FoodLog.deleteOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: true }); });
router.get('/exercise-logs', async (req, res) => res.json({ data: await ExerciseLog.find({ userId: req.user._id, date: req.query.date }).sort({ createdAt: 1 }) }));
router.post('/exercise-logs', body('exerciseType').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); res.json({ data: await ExerciseLog.create({ ...req.body, userId: req.user._id }) }); });
router.delete('/exercise-logs/:id', async (req, res) => { await ExerciseLog.deleteOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: true }); });
router.get('/diet-plans', async (req, res) => res.json({ data: await DietPlan.find({ userId: req.user._id, dayOfWeek: req.query.dayOfWeek }).sort({ createdAt: 1 }) }));
router.post('/diet-plans', body('mealName').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); res.json({ data: await DietPlan.create({ ...req.body, userId: req.user._id }) }); });
router.delete('/diet-plans/:id', async (req, res) => { await DietPlan.deleteOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: true }); });

export default router;