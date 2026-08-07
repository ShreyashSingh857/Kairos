const express = require('express');
const router = express.Router();
const { productivityController } = require('../controllers');
const { authenticateToken, validateRequest } = require('../middleware');
const schemas = require('../utils/validation');

router.use(authenticateToken);

router.get('/projects', productivityController.getProjects.bind(productivityController));
router.get('/projects/:id', productivityController.getProjectById.bind(productivityController));
router.post('/projects', validateRequest(schemas.productivity.createProject), productivityController.createProject.bind(productivityController));

router.get('/tasks', productivityController.getTasks.bind(productivityController));
router.post('/tasks', validateRequest(schemas.productivity.createTask), productivityController.createTask.bind(productivityController));
router.put('/tasks/:id', validateRequest(schemas.productivity.updateTask), productivityController.updateTask.bind(productivityController));
router.delete('/tasks/:id', productivityController.deleteTask.bind(productivityController));

router.get('/day-planner', productivityController.getDayPlanner.bind(productivityController));
router.post('/day-planner', validateRequest(schemas.productivity.createDayPlannerEntry), productivityController.createDayPlannerEntry.bind(productivityController));

module.exports = router;