import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/User.js';

export function configurePassport() {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || !process.env.GOOGLE_CALLBACK_URL) {
    return;
  }

  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
  }, async (_accessToken, _refreshToken, profile, done) => {
    const email = profile.emails?.[0]?.value;
    const googleId = profile.id;
    let user = await User.findOne({ $or: [{ googleId }, { email }] });
    if (!user) user = await User.create({ googleId, email, fullName: profile.displayName, avatarUrl: profile.photos?.[0]?.value });
    else if (!user.googleId) { user.googleId = googleId; await user.save(); }
    done(null, user);
  }));
}