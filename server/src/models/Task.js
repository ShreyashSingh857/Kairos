import mongoose from 'mongoose';

const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' }, title: String, description: String, priority: String, status: String, dueDate: String, duration: Number, isRecurring: Boolean }, { timestamps: true });

export default mongoose.model('Task', schema);