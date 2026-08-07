const express = require('express');
const router = express.Router();
const { academicController } = require('../controllers');
const { authenticateToken, validateRequest } = require('../middleware');
const schemas = require('../utils/validation');

router.use(authenticateToken);

router.get('/courses', academicController.getCourses.bind(academicController));
router.get('/courses/:id', academicController.getCourseById.bind(academicController));
router.post('/courses', validateRequest(schemas.academic.createCourse), academicController.createCourse.bind(academicController));
router.put('/courses/:id', validateRequest(schemas.academic.updateCourse), academicController.updateCourse.bind(academicController));
router.delete('/courses/:id', academicController.deleteCourse.bind(academicController));

router.get('/courses/:courseId/chapters', academicController.getChapters.bind(academicController));
router.get('/courses/:courseId/attendance', academicController.getAttendance.bind(academicController));

module.exports = router;