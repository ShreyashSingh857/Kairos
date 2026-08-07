const queries = require('../db/queries');
const { AcademicModels, VitalityModels, ProductivityModels, UserModels } = require('../models');

class AcademicService {
  async getCourses(userId) {
    return queries.academic.getCourses(userId);
  }

  async getCourseById(courseId, userId) {
    return queries.academic.getCourseById(courseId, userId);
  }

  async createCourse(userId, courseData) {
    return queries.academic.createCourse(userId, courseData);
  }

  async updateCourse(courseId, userId, courseData) {
    return queries.academic.updateCourse(courseId, userId, courseData);
  }

  async deleteCourse(courseId, userId) {
    return queries.academic.deleteCourse(courseId, userId);
  }

  async getChapters(courseId, userId) {
    return queries.academic.getChapters(courseId, userId);
  }

  async getAttendance(courseId, userId) {
    return queries.academic.getAttendance(courseId, userId);
  }
}

class VitalityService {
  async getLogs(userId, type = null) {
    return queries.vitality.getLogs(userId, type);
  }

  async createLog(userId, logData) {
    return queries.vitality.createLog(userId, logData);
  }

  async getGoals(userId) {
    return queries.vitality.getGoals(userId);
  }

  async createGoal(userId, goalData) {
    return queries.vitality.createGoal(userId, goalData);
  }

  async updateGoalProgress(goalId, userId, progress) {
    return queries.vitality.updateGoalProgress(goalId, userId, progress);
  }
}

class ProductivityService {
  async getProjects(userId) {
    return queries.productivity.getProjects(userId);
  }

  async getProjectById(projectId, userId) {
    return queries.productivity.getProjectById(projectId, userId);
  }

  async createProject(userId, projectData) {
    return queries.productivity.createProject(userId, projectData);
  }

  async getTasks(userId, projectId = null) {
    return queries.productivity.getTasks(userId, projectId);
  }

  async createTask(userId, taskData) {
    return queries.productivity.createTask(userId, taskData);
  }

  async updateTask(taskId, userId, taskData) {
    return queries.productivity.updateTask(taskId, userId, taskData);
  }

  async deleteTask(taskId, userId) {
    return queries.productivity.deleteTask(taskId, userId);
  }

  async getDayPlanner(userId, date) {
    return queries.productivity.getDayPlanner(userId, date);
  }

  async createDayPlannerEntry(userId, entryData) {
    return queries.productivity.createDayPlannerEntry(userId, entryData);
  }
}

class UserService {
  async getUserById(userId) {
    return queries.user.getUserById(userId);
  }

  async getUserByEmail(email) {
    return queries.user.getUserByEmail(email);
  }

  async createUser(userData) {
    return queries.user.createUser(userData);
  }

  async updateUser(userId, userData) {
    return queries.user.updateUser(userId, userData);
  }
}

module.exports = {
  academicService: new AcademicService(),
  vitalityService: new VitalityService(),
  productivityService: new ProductivityService(),
  userService: new UserService(),
};