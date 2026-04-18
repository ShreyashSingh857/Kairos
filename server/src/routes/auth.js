import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import passport from 'passport';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });
const tokenFor = user => jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const sendUser = user => ({ _id: user._id, googleId: user.googleId, email: user.email, fullName: user.fullName, username: user.username, avatarUrl: user.avatarUrl, avatarFileId: user.avatarFileId, institutionId: user.institutionId, weight: user.weight, height: user.height, gender: user.gender, dob: user.dob, activityLevel: user.activityLevel, fitnessGoal: user.fitnessGoal, caloricTarget: user.caloricTarget, hydrationTarget: user.hydrationTarget, createdAt: user.createdAt, updatedAt: user.updatedAt });
const googleAuthReady = () => Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_CALLBACK_URL && process.env.GOOGLE_CLIENT_SECRET !== process.env.JWT_SECRET);
const googleAuthError = res => res.status(503).json({ error: 'Google login is not configured correctly. Set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and GOOGLE_CALLBACK_URL in server/.env.' });

router.post('/register', limiter, body('email').isEmail(), body('password').isLength({ min: 8 }), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });
  const { email, password, fullName, username } = req.body;
  if (await User.findOne({ email })) return res.status(409).json({ error: 'Email already in use' });
  const user = await User.create({ email, passwordHash: await bcrypt.hash(password, Number(process.env.BCRYPT_ROUNDS || 12)), fullName, username });
  return res.json({ data: { token: tokenFor(user), user: sendUser(user) } });
});

router.post('/login', limiter, body('email').isEmail(), body('password').notEmpty(), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });
  const user = await User.findOne({ email: req.body.email });
  if (!user || !user.passwordHash || !(await bcrypt.compare(req.body.password, user.passwordHash))) return res.status(401).json({ error: 'Invalid credentials' });
  return res.json({ data: { token: tokenFor(user), user: sendUser(user) } });
});

router.get('/google', (req, res, next) => (googleAuthReady() ? passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next) : googleAuthError(res)));
router.get('/google/callback', (req, res, next) => (googleAuthReady() ? passport.authenticate('google', { session: false, failureRedirect: '/login' })(req, res, next) : googleAuthError(res)), (req, res) => res.redirect(`${process.env.CLIENT_URL}/login?token=${tokenFor(req.user)}`));
router.get('/me', authMiddleware, async (req, res) => { const user = await User.findById(req.user._id).select('-passwordHash'); return res.json({ data: user }); });

export default router;