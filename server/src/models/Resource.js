import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, title: String, type: String, url: String, fileId: String, ownerType: String, ownerId: { type: mongoose.Schema.Types.ObjectId }, isPublic: Boolean }, { timestamps: true });
export default mongoose.model('Resource', schema);