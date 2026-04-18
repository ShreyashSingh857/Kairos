import mongoose from 'mongoose';

const item = new mongoose.Schema({ title: String, status: String, revisionCount: Number }, { timestamps: true });
const log = new mongoose.Schema({ date: String, status: String }, { timestamps: true });
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, name: String, semesterLabel: String, professorName: String, credits: Number, targetAttendance: Number, category: String, chapters: [item], attendanceLogs: [log] }, { timestamps: true });

export default mongoose.model('Subject', schema);