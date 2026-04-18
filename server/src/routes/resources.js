import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import Resource from '../models/Resource.js';
import { authMiddleware } from '../middleware/auth.js';
import { resourceUpload } from '../utils/upload.js';
import { getBucket } from '../utils/gridfs.js';

const router = Router(); router.use(authMiddleware);
router.get('/', async (req, res) => { const { ownerType, ownerId, isPublic } = req.query; const criteria = isPublic === 'true' ? { isPublic: true } : { userId: req.user._id }; const data = await Resource.find({ ...criteria, ...(ownerType && ownerId ? { ownerType, ownerId } : {}) }).sort({ createdAt: -1 }); res.json({ data }); });
router.post('/', body('title').notEmpty(), body('ownerType').isIn(['project', 'chapter']), body('ownerId').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); const data = await Resource.create({ ...req.body, userId: req.user._id, ownerId: new mongoose.Types.ObjectId(req.body.ownerId), isPublic: req.body.isPublic === true || req.body.isPublic === 'true' }); res.json({ data }); });
router.post('/upload', resourceUpload.single('file'), body('ownerType').isIn(['project', 'chapter']), body('ownerId').notEmpty(), body('title').notEmpty(), async (req, res) => { const e = validationResult(req); if (!e.isEmpty()) return res.status(400).json({ error: e.array()[0].msg }); if (!req.file) return res.status(400).json({ error: 'File is required' }); const bucket = getBucket(); const upload = bucket.openUploadStream(req.file.originalname, { contentType: req.file.mimetype, metadata: { contentType: req.file.mimetype } }); upload.end(req.file.buffer); upload.on('finish', async () => { const resource = await Resource.create({ userId: req.user._id, ownerType: req.body.ownerType, ownerId: new mongoose.Types.ObjectId(req.body.ownerId), title: req.body.title, type: req.body.type, fileId: String(upload.id), url: `/api/files/${upload.id}`, isPublic: req.body.isPublic === 'true' }); res.json({ data: resource }); }); });
router.delete('/:id', async (req, res) => { const resource = await Resource.findOne({ _id: req.params.id, userId: req.user._id }); if (resource?.fileId) await getBucket().delete(new mongoose.Types.ObjectId(resource.fileId)); await Resource.deleteOne({ _id: req.params.id, userId: req.user._id }); res.json({ data: true }); });

export default router;