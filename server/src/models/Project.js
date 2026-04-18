import mongoose from 'mongoose';

const milestone = new mongoose.Schema({ title: String, status: String, dueDate: String }, { timestamps: true });
const member = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, role: String }, { _id: false, timestamps: true });
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, title: String, description: String, deadline: String, colorTag: String, status: String, milestones: [milestone], members: [member] }, { timestamps: true });

export default mongoose.model('Project', schema);