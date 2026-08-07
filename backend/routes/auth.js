const express = require('express');
const router = express.Router();
const { userService } = require('../services');
const { validateRequest } = require('../middleware');
const schemas = require('../utils/validation');
const jwt = require('jsonwebtoken');
const config = require('../config');
const bcrypt = require('bcryptjs');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
};

router.post('/register', validateRequest(schemas.auth.register), async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    const existingUser = await userService.getUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ success: false, error: 'Email already registered' });
    }
    
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await userService.createUser({ email, password_hash: passwordHash, name });
    
    const token = generateToken(user);
    const sanitizedUser = { id: user.id, email: user.email, name: user.name, created_at: user.created_at };
    
    res.status(201).json({ success: true, data: { user: sanitizedUser, token } });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, error: 'Registration failed' });
  }
});

router.post('/login', validateRequest(schemas.auth.login), async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await userService.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
    
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
    
    const token = generateToken(user);
    const sanitizedUser = { id: user.id, email: user.email, name: user.name, avatar_url: user.avatar_url, created_at: user.created_at };
    
    res.json({ success: true, data: { user: sanitizedUser, token } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});

module.exports = router;