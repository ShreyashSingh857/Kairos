import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, date: String, exerciseType: String, durationMinutes: Number, caloriesBurned: Number, sets: Number, reps: Number, weightLifted: Number }, { timestamps: true });
export default mongoose.model('ExerciseLog', schema);