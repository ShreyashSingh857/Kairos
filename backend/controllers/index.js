const {
  academicService,
  vitalityService,
  productivityService,
  userService,
} = require('../services');

class AcademicController {
  async getCourses(req, res) {
    try {
      const courses = await academicService.getCourses(req.user.id);
      res.json({ success: true, data: courses });
    } catch (error) {
      console.error('Get courses error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve courses' });
    }
  }

  async getCourseById(req, res) {
    try {
      const course = await academicService.getCourseById(req.params.id, req.user.id);
      if (!course) {
        return res.status(404).json({ success: false, error: 'Course not found' });
      }
      res.json({ success: true, data: course });
    } catch (error) {
      console.error('Get course error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve course' });
    }
  }

  async createCourse(req, res) {
    try {
      const course = await academicService.createCourse(req.user.id, req.body);
      res.status(201).json({ success: true, data: course });
    } catch (error) {
      console.error('Create course error:', error);
      res.status(500).json({ success: false, error: 'Failed to create course' });
    }
  }

  async updateCourse(req, res) {
    try {
      const course = await academicService.updateCourse(req.params.id, req.user.id, req.body);
      if (!course) {
        return res.status(404).json({ success: false, error: 'Course not found' });
      }
      res.json({ success: true, data: course });
    } catch (error) {
      console.error('Update course error:', error);
      res.status(500).json({ success: false, error: 'Failed to update course' });
    }
  }

  async deleteCourse(req, res) {
    try {
      const course = await academicService.deleteCourse(req.params.id, req.user.id);
      if (!course) {
        return res.status(404).json({ success: false, error: 'Course not found' });
      }
      res.json({ success: true, data: course });
    } catch (error) {
      console.error('Delete course error:', error);
      res.status(500).json({ success: false, error: 'Failed to delete course' });
    }
  }

  async getChapters(req, res) {
    try {
      const chapters = await academicService.getChapters(req.params.courseId, req.user.id);
      res.json({ success: true, data: chapters });
    } catch (error) {
      console.error('Get chapters error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve chapters' });
    }
  }

  async getAttendance(req, res) {
    try {
      const attendance = await academicService.getAttendance(req.params.courseId, req.user.id);
      res.json({ success: true, data: attendance });
    } catch (error) {
      console.error('Get attendance error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve attendance' });
    }
  }
}

class VitalityController {
  async getLogs(req, res) {
    try {
      const type = req.query.type || null;
      const logs = await vitalityService.getLogs(req.user.id, type);
      res.json({ success: true, data: logs });
    } catch (error) {
      console.error('Get vitality logs error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve logs' });
    }
  }

  async createLog(req, res) {
    try {
      const log = await vitalityService.createLog(req.user.id, req.body);
      res.status(201).json({ success: true, data: log });
    } catch (error) {
      console.error('Create vitality log error:', error);
      res.status(500).json({ success: false, error: 'Failed to create log' });
    }
  }

  async getGoals(req, res) {
    try {
      const goals = await vitalityService.getGoals(req.user.id);
      res.json({ success: true, data: goals });
    } catch (error) {
      console.error('Get goals error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve goals' });
    }
  }

  async createGoal(req, res) {
    try {
      const goal = await vitalityService.createGoal(req.user.id, req.body);
      res.status(201).json({ success: true, data: goal });
    } catch (error) {
      console.error('Create goal error:', error);
      res.status(500).json({ success: false, error: 'Failed to create goal' });
    }
  }

  async updateGoalProgress(req, res) {
    try {
      const goal = await vitalityService.updateGoalProgress(req.params.id, req.user.id, req.body.progress);
      if (!goal) {
        return res.status(404).json({ success: false, error: 'Goal not found' });
      }
      res.json({ success: true, data: goal });
    } catch (error) {
      console.error('Update goal progress error:', error);
      res.status(500).json({ success: false, error: 'Failed to update goal progress' });
    }
  }
}

class ProductivityController {
  async getProjects(req, res) {
    try {
      const projects = await productivityService.getProjects(req.user.id);
      res.json({ success: true, data: projects });
    } catch (error) {
      console.error('Get projects error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve projects' });
    }
  }

  async getProjectById(req, res) {
    try {
      const project = await productivityService.getProjectById(req.params.id, req.user.id);
      if (!project) {
        return res.status(404).json({ success: false, error: 'Project not found' });
      }
      res.json({ success: true, data: project });
    } catch (error) {
      console.error('Get project error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve project' });
    }
  }

  async createProject(req, res) {
    try {
      const project = await productivityService.createProject(req.user.id, req.body);
      res.status(201).json({ success: true, data: project });
    } catch (error) {
      console.error('Create project error:', error);
      res.status(500).json({ success: false, error: 'Failed to create project' });
    }
  }

  async getTasks(req, res) {
    try {
      const projectId = req.query.projectId || null;
      const tasks = await productivityService.getTasks(req.user.id, projectId);
      res.json({ success: true, data: tasks });
    } catch (error) {
      console.error('Get tasks error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve tasks' });
    }
  }

  async createTask(req, res) {
    try {
      const task = await productivityService.createTask(req.user.id, req.body);
      res.status(201).json({ success: true, data: task });
    } catch (error) {
      console.error('Create task error:', error);
      res.status(500).json({ success: false, error: 'Failed to create task' });
    }
  }

  async updateTask(req, res) {
    try {
      const task = await productivityService.updateTask(req.params.id, req.user.id, req.body);
      if (!task) {
        return res.status(404).json({ success: false, error: 'Task not found' });
      }
      res.json({ success: true, data: task });
    } catch (error) {
      console.error('Update task error:', error);
      res.status(500).json({ success: false, error: 'Failed to update task' });
    }
  }

  async deleteTask(req, res) {
    try {
      const task = await productivityService.deleteTask(req.params.id, req.user.id);
      if (!task) {
        return res.status(404).json({ success: false, error: 'Task not found' });
      }
      res.json({ success: true, data: task });
    } catch (error) {
      console.error('Delete task error:', error);
      res.status(500).json({ success: false, error: 'Failed to delete task' });
    }
  }

  async getDayPlanner(req, res) {
    try {
      const { date } = req.query;
      if (!date) {
        return res.status(400).json({ success: false, error: 'Date parameter is required' });
      }
      const entries = await productivityService.getDayPlanner(req.user.id, date);
      res.json({ success: true, data: entries });
    } catch (error) {
      console.error('Get day planner error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve day planner' });
    }
  }

  async createDayPlannerEntry(req, res) {
    try {
      const entry = await productivityService.createDayPlannerEntry(req.user.id, req.body);
      res.status(201).json({ success: true, data: entry });
    } catch (error) {
      console.error('Create day planner entry error:', error);
      res.status(500).json({ success: false, error: 'Failed to create entry' });
    }
  }
}

class UserController {
  async getProfile(req, res) {
    try {
      const user = await userService.getUserById(req.user.id);
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
      res.json({ success: true, data: user });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve profile' });
    }
  }

  async updateProfile(req, res) {
    try {
      const user = await userService.updateUser(req.user.id, req.body);
      res.json({ success: true, data: user });
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ success: false, error: 'Failed to update profile' });
    }
  }
}

module.exports = {
  academicController: new AcademicController(),
  vitalityController: new VitalityController(),
  productivityController: new ProductivityController(),
  userController: new UserController(),
};