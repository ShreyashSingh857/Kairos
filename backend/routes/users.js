const express = require('express');
const router = express.Router();
const { userController } = require('../controllers');
const { authenticateToken, validateRequest } = require('../middleware');
const schemas = require('../utils/validation');

router.use(authenticateToken);

router.get('/profile', userController.getProfile.bind(userController));
router.put('/profile', validateRequest(schemas.user.updateProfile), userController.updateProfile.bind(userController));

module.exports = router;