import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, unique: true, index: true },
  type: String,
}, { timestamps: true });

export default mongoose.model('Institution', schema);