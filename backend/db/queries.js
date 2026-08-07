const db = require('./connection');

const academicQueries = {
  async getCourses(userId) {
    const result = await db.query(
      'SELECT * FROM courses WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  },

  async getCourseById(courseId, userId) {
    const result = await db.query(
      'SELECT * FROM courses WHERE id = $1 AND user_id = $2',
      [courseId, userId]
    );
    return result.rows[0];
  },

  async createCourse(userId, courseData) {
    const { name, code, credits, semester } = courseData;
    const result = await db.query(
      'INSERT INTO courses (user_id, name, code, credits, semester) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [userId, name, code, credits, semester]
    );
    return result.rows[0];
  },

  async updateCourse(courseId, userId, courseData) {
    const { name, code, credits, semester } = courseData;
    const result = await db.query(
      'UPDATE courses SET name = $1, code = $2, credits = $3, semester = $4, updated_at = NOW() WHERE id = $5 AND user_id = $6 RETURNING *',
      [name, code, credits, semester, courseId, userId]
    );
    return result.rows[0];
  },

  async deleteCourse(courseId, userId) {
    const result = await db.query(
      'DELETE FROM courses WHERE id = $1 AND user_id = $2 RETURNING *',
      [courseId, userId]
    );
    return result.rows[0];
  },

  async getChapters(courseId, userId) {
    const result = await db.query(
      'SELECT * FROM chapters WHERE course_id = $1 AND user_id = $2 ORDER BY chapter_number',
      [courseId, userId]
    );
    return result.rows;
  },

  async getAttendance(courseId, userId) {
    const result = await db.query(
      'SELECT * FROM attendance WHERE course_id = $1 AND user_id = $2 ORDER BY date DESC',
      [courseId, userId]
    );
    return result.rows;
  },
};

const vitalityQueries = {
  async getLogs(userId, type = null) {
    let query = 'SELECT * FROM vitality_logs WHERE user_id = $1';
    const params = [userId];
    
    if (type) {
      query += ' AND type = $2';
      params.push(type);
    }
    
    query += ' ORDER BY created_at DESC';
    const result = await db.query(query, params);
    return result.rows;
  },

  async createLog(userId, logData) {
    const { type, data, date } = logData;
    const result = await db.query(
      'INSERT INTO vitality_logs (user_id, type, data, date) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, type, JSON.stringify(data), date || new Date()]
    );
    return result.rows[0];
  },

  async getGoals(userId) {
    const result = await db.query(
      'SELECT * FROM vitality_goals WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  },

  async createGoal(userId, goalData) {
    const { type, target, unit, deadline } = goalData;
    const result = await db.query(
      'INSERT INTO vitality_goals (user_id, type, target, unit, deadline) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [userId, type, target, unit, deadline]
    );
    return result.rows[0];
  },

  async updateGoalProgress(goalId, userId, progress) {
    const result = await db.query(
      'UPDATE vitality_goals SET current_progress = $1, updated_at = NOW() WHERE id = $2 AND user_id = $3 RETURNING *',
      [progress, goalId, userId]
    );
    return result.rows[0];
  },
};

const productivityQueries = {
  async getProjects(userId) {
    const result = await db.query(
      'SELECT * FROM projects WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  },

  async getProjectById(projectId, userId) {
    const result = await db.query(
      'SELECT * FROM projects WHERE id = $1 AND user_id = $2',
      [projectId, userId]
    );
    return result.rows[0];
  },

  async createProject(userId, projectData) {
    const { name, description, color } = projectData;
    const result = await db.query(
      'INSERT INTO projects (user_id, name, description, color) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, name, description, color]
    );
    return result.rows[0];
  },

  async getTasks(userId, projectId = null) {
    let query = 'SELECT * FROM tasks WHERE user_id = $1';
    const params = [userId];
    
    if (projectId) {
      query += ' AND project_id = $2';
      params.push(projectId);
    }
    
    query += ' ORDER BY position, created_at';
    const result = await db.query(query, params);
    return result.rows;
  },

  async createTask(userId, taskData) {
    const { project_id, title, description, status, priority, due_date, position } = taskData;
    const result = await db.query(
      `INSERT INTO tasks (user_id, project_id, title, description, status, priority, due_date, position) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [userId, project_id, title, description, status || 'todo', priority || 'medium', due_date, position || 0]
    );
    return result.rows[0];
  },

  async updateTask(taskId, userId, taskData) {
    const { title, description, status, priority, due_date, position } = taskData;
    const result = await db.query(
      `UPDATE tasks SET 
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        status = COALESCE($3, status),
        priority = COALESCE($4, priority),
        due_date = COALESCE($5, due_date),
        position = COALESCE($6, position),
        updated_at = NOW()
       WHERE id = $7 AND user_id = $8 RETURNING *`,
      [title, description, status, priority, due_date, position, taskId, userId]
    );
    return result.rows[0];
  },

  async deleteTask(taskId, userId) {
    const result = await db.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
      [taskId, userId]
    );
    return result.rows[0];
  },

  async getDayPlanner(userId, date) {
    const result = await db.query(
      'SELECT * FROM day_planner WHERE user_id = $1 AND date = $2 ORDER BY start_time',
      [userId, date]
    );
    return result.rows;
  },

  async createDayPlannerEntry(userId, entryData) {
    const { date, start_time, end_time, title, type, task_id } = entryData;
    const result = await db.query(
      'INSERT INTO day_planner (user_id, date, start_time, end_time, title, type, task_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [userId, date, start_time, end_time, title, type, task_id]
    );
    return result.rows[0];
  },
};

const userQueries = {
  async getUserById(userId) {
    const result = await db.query(
      'SELECT id, email, name, avatar_url, created_at FROM users WHERE id = $1',
      [userId]
    );
    return result.rows[0];
  },

  async getUserByEmail(email) {
    const result = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  },

  async createUser(userData) {
    const { email, password_hash, name } = userData;
    const result = await db.query(
      'INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3) RETURNING id, email, name, created_at',
      [email, password_hash, name]
    );
    return result.rows[0];
  },

  async updateUser(userId, userData) {
    const { name, avatar_url } = userData;
    const result = await db.query(
      'UPDATE users SET name = COALESCE($1, name), avatar_url = COALESCE($2, avatar_url), updated_at = NOW() WHERE id = $3 RETURNING id, email, name, avatar_url, created_at',
      [name, avatar_url, userId]
    );
    return result.rows[0];
  },
};

module.exports = {
  academic: academicQueries,
  vitality: vitalityQueries,
  productivity: productivityQueries,
  user: userQueries,
};