class AcademicModels {
  static course = {
    table: 'courses',
    columns: ['id', 'user_id', 'name', 'code', 'credits', 'semester', 'color', 'created_at', 'updated_at'],
    required: ['user_id', 'name'],
  };

  static chapter = {
    table: 'chapters',
    columns: ['id', 'course_id', 'user_id', 'chapter_number', 'title', 'description', 'status', 'completed_at', 'created_at'],
    required: ['course_id', 'user_id', 'chapter_number', 'title'],
  };

  static attendance = {
    table: 'attendance',
    columns: ['id', 'course_id', 'user_id', 'date', 'status', 'notes', 'created_at'],
    required: ['course_id', 'user_id', 'date', 'status'],
  };

  static syllabus = {
    table: 'syllabus',
    columns: ['id', 'course_id', 'user_id', 'topic', 'description', 'status', 'deadline', 'created_at'],
    required: ['course_id', 'user_id', 'topic'],
  };
}

class VitalityModels {
  static log = {
    table: 'vitality_logs',
    columns: ['id', 'user_id', 'type', 'data', 'date', 'notes', 'created_at'],
    required: ['user_id', 'type', 'data'],
    types: ['exercise', 'diet', 'sleep', 'water', 'meditation', 'custom'],
  };

  static goal = {
    table: 'vitality_goals',
    columns: ['id', 'user_id', 'type', 'target', 'unit', 'current_progress', 'deadline', 'is_active', 'created_at', 'updated_at'],
    required: ['user_id', 'type', 'target', 'unit'],
    types: ['exercise', 'diet', 'sleep', 'water', 'steps', 'calories', 'custom'],
  };

  static metric = {
    table: 'vitality_metrics',
    columns: ['id', 'user_id', 'name', 'value', 'unit', 'target', 'category', 'date', 'created_at'],
    required: ['user_id', 'name', 'value', 'unit'],
    categories: ['body', 'fitness', 'nutrition', 'sleep', 'mental'],
  };
}

class ProductivityModels {
  static project = {
    table: 'projects',
    columns: ['id', 'user_id', 'name', 'description', 'color', 'icon', 'is_archived', 'created_at', 'updated_at'],
    required: ['user_id', 'name'],
  };

  static task = {
    table: 'tasks',
    columns: ['id', 'user_id', 'project_id', 'title', 'description', 'status', 'priority', 'due_date', 'position', 'completed_at', 'created_at', 'updated_at'],
    required: ['user_id', 'title'],
    statuses: ['todo', 'in_progress', 'review', 'done'],
    priorities: ['low', 'medium', 'high', 'urgent'],
  };

  static dayPlanner = {
    table: 'day_planner',
    columns: ['id', 'user_id', 'date', 'start_time', 'end_time', 'title', 'type', 'task_id', 'color', 'created_at'],
    required: ['user_id', 'date', 'start_time', 'title'],
    types: ['task', 'event', 'break', 'study', 'exercise', 'custom'],
  };

  static resource = {
    table: 'resources',
    columns: ['id', 'user_id', 'project_id', 'title', 'url', 'type', 'description', 'created_at'],
    required: ['user_id', 'title', 'url'],
    types: ['link', 'file', 'note', 'document'],
  };
}

class UserModels {
  static user = {
    table: 'users',
    columns: ['id', 'email', 'password_hash', 'name', 'avatar_url', 'timezone', 'preferences', 'created_at', 'updated_at'],
    required: ['email', 'password_hash'],
  };

  static session = {
    table: 'sessions',
    columns: ['id', 'user_id', 'token', 'expires_at', 'created_at'],
    required: ['user_id', 'token', 'expires_at'],
  };
}

module.exports = {
  AcademicModels,
  VitalityModels,
  ProductivityModels,
  UserModels,
};