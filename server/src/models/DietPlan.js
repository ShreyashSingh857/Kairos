import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, dayOfWeek: String, mealType: String, mealName: String, calories: Number, protein: Number, carbs: Number, fats: Number }, { timestamps: true });
export default mongoose.model('DietPlan', schema);