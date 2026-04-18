import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';
import { avatarUpload } from '../utils/upload.js';
import { getBucket } from '../utils/gridfs.js';

const router = Router(); router.use(authMiddleware);

router.get('/me', async (req, res) => { const user = await User.findById(req.user._id).select('-passwordHash'); res.json({ data: user }); });
router.patch('/me', body('fullName').optional().isString(), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });
  const user = await User.findByIdAndUpdate(req.user._id, req.body, { new: true }).select('-passwordHash'); res.json({ data: user });
});
router.post('/me/avatar', avatarUpload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'File is required' });
  const bucket = getBucket(); const upload = bucket.openUploadStream(req.file.originalname, { contentType: req.file.mimetype, metadata: { contentType: req.file.mimetype } });
  upload.end(req.file.buffer);
  upload.on('finish', async () => { const user = await User.findByIdAndUpdate(req.user._id, { avatarFileId: String(upload.id), avatarUrl: `/api/files/${upload.id}` }, { new: true }).select('-passwordHash'); res.json({ data: user }); });
});

export default router;