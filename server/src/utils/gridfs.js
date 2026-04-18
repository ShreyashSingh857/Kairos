import mongoose from 'mongoose';

export function getBucket() {
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'files' });
}