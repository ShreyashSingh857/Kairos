const express = require('express');
const router = express.Router();

const academicRouter = require('./academic');
const vitalityRouter = require('./vitality');
const productivityRouter = require('./productivity');
const usersRouter = require('./users');
const authRouter = require('./auth');

router.use('/academic', academicRouter);
router.use('/vitality', vitalityRouter);
router.use('/productivity', productivityRouter);
router.use('/users', usersRouter);
router.use('/auth', authRouter);

router.get('/health', (req, res) => {
  res.json({ status: 'Operational', timestamp: new Date().toISOString() });
});

module.exports = router;