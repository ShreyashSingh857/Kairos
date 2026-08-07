const express = require('express');
const router = express.Router();
const { vitalityController } = require('../controllers');
const { authenticateToken, validateRequest } = require('../middleware');
const schemas = require('../utils/validation');

router.use(authenticateToken);

router.get('/logs', vitalityController.getLogs.bind(vitalityController));
router.post('/logs', validateRequest(schemas.vitality.createLog), vitalityController.createLog.bind(vitalityController));

router.get('/goals', vitalityController.getGoals.bind(vitalityController));
router.post('/goals', validateRequest(schemas.vitality.createGoal), vitalityController.createGoal.bind(vitalityController));
router.patch('/goals/:id/progress', validateRequest(schemas.vitality.updateGoalProgress), vitalityController.updateGoalProgress.bind(vitalityController));

module.exports = router;