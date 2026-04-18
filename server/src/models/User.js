import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  googleId: String, email: { type: String, unique: true, sparse: true },
  passwordHash: String, fullName: String, username: String,
  avatarUrl: String, avatarFileId: String,
  institutionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institution' },
  weight: Number, height: Number, gender: String, dob: String,
  activityLevel: String, fitnessGoal: String, caloricTarget: Number,
  hydrationTarget: Number,
}, { timestamps: true });

export default mongoose.model('User', schema);