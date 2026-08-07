const Joi = require('joi');

const schemas = {
  academic: {
    createCourse: Joi.object({
      name: Joi.string().min(1).max(100).required(),
      code: Joi.string().max(20).allow(''),
      credits: Joi.number().integer().min(1).max(6).default(3),
      semester: Joi.string().max(20).allow(''),
      color: Joi.string().pattern(/^#[0-9A-Fa-f]{6}$/).allow(''),
    }),
    updateCourse: Joi.object({
      name: Joi.string().min(1).max(100),
      code: Joi.string().max(20).allow(''),
      credits: Joi.number().integer().min(1).max(6),
      semester: Joi.string().max(20).allow(''),
      color: Joi.string().pattern(/^#[0-9A-Fa-f]{6}$/).allow(''),
    }).min(1),
  },

  vitality: {
    createLog: Joi.object({
      type: Joi.string().valid('exercise', 'diet', 'sleep', 'water', 'meditation', 'custom').required(),
      data: Joi.object().required(),
      date: Joi.date().iso().allow(''),
      notes: Joi.string().max(500).allow(''),
    }),
    createGoal: Joi.object({
      type: Joi.string().valid('exercise', 'diet', 'sleep', 'water', 'steps', 'calories', 'custom').required(),
      target: Joi.number().positive().required(),
      unit: Joi.string().max(20).required(),
      deadline: Joi.date().iso().allow(''),
    }),
    updateGoalProgress: Joi.object({
      progress: Joi.number().min(0).required(),
    }),
  },

  productivity: {
    createProject: Joi.object({
      name: Joi.string().min(1).max(100).required(),
      description: Joi.string().max(1000).allow(''),
      color: Joi.string().pattern(/^#[0-9A-Fa-f]{6}$/).allow(''),
      icon: Joi.string().max(50).allow(''),
    }),
    createTask: Joi.object({
      project_id: Joi.string().uuid().allow(null, ''),
      title: Joi.string().min(1).max(200).required(),
      description: Joi.string().max(2000).allow(''),
      status: Joi.string().valid('todo', 'in_progress', 'review', 'done').default('todo'),
      priority: Joi.string().valid('low', 'medium', 'high', 'urgent').default('medium'),
      due_date: Joi.date().iso().allow(''),
      position: Joi.number().integer().min(0).default(0),
    }),
    updateTask: Joi.object({
      title: Joi.string().min(1).max(200),
      description: Joi.string().max(2000).allow(''),
      status: Joi.string().valid('todo', 'in_progress', 'review', 'done'),
      priority: Joi.string().valid('low', 'medium', 'high', 'urgent'),
      due_date: Joi.date().iso().allow(''),
      position: Joi.number().integer().min(0),
    }).min(1),
    createDayPlannerEntry: Joi.object({
      date: Joi.date().iso().required(),
      start_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
      end_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
      title: Joi.string().min(1).max(200).required(),
      type: Joi.string().valid('task', 'event', 'break', 'study', 'exercise', 'custom').default('task'),
      task_id: Joi.string().uuid().allow(null, ''),
      color: Joi.string().pattern(/^#[0-9A-Fa-f]{6}$/).allow(''),
    }),
  },

  user: {
    updateProfile: Joi.object({
      name: Joi.string().min(1).max(100),
      avatar_url: Joi.string().uri().allow(''),
    }).min(1),
  },

  auth: {
    register: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(8).max(128).required(),
      name: Joi.string().min(1).max(100).required(),
    }),
    login: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().required(),
    }),
  },
};

module.exports = schemas;