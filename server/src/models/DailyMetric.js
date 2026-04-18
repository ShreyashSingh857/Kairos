import mongoose from 'mongoose';

const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, date: { type: String, index: true }, caloriesConsumed: Number, proteinConsumed: Number, carbsConsumed: Number, fatsConsumed: Number, caloriesBurned: Number, waterIntake: Number, moodRating: Number, sleepHours: Number }, { timestamps: true });
schema.index({ userId: 1, date: 1 }, { unique: true });
export default mongoose.model('DailyMetric', schema);