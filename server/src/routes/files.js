import { Router } from 'express';
import mongoose from 'mongoose';
import { getBucket } from '../utils/gridfs.js';

const router = Router();

router.get('/:fileId', async (req, res) => {
  const fileId = new mongoose.Types.ObjectId(req.params.fileId);
  const file = await mongoose.connection.db.collection('files.files').findOne({ _id: fileId });
  if (!file) return res.status(404).json({ error: 'File not found' });
  res.set('Content-Type', file.metadata?.contentType || file.contentType || 'application/octet-stream');
  getBucket().openDownloadStream(fileId).pipe(res);
});

export default router;