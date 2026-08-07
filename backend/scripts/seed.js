const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'kairos',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

async function seedDatabase() {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Create demo user
    const passwordHash = await bcrypt.hash('demo123', 12);
    const userResult = await client.query(
      `INSERT INTO users (email, password_hash, name) 
       VALUES ($1, $2, $3) 
       ON CONFLICT (email) DO UPDATE SET password_hash = $2, name = $3
       RETURNING id`,
      ['demo@kairos.app', passwordHash, 'Demo User']
    );
    
    const userId = userResult.rows[0].id;
    console.log(`✅ Demo user created/updated: ${userId}`);
    
    // Create sample courses
    const courses = [
      { name: 'Data Structures & Algorithms', code: 'CS201', credits: 4, semester: 'Fall 2024', color: '#EF4444' },
      { name: 'Database Systems', code: 'CS301', credits: 3, semester: 'Fall 2024', color: '#3B82F6' },
      { name: 'Operating Systems', code: 'CS350', credits: 4, semester: 'Fall 2024', color: '#10B981' },
      { name: 'Computer Networks', code: 'CS401', credits: 3, semester: 'Fall 2024', color: '#F59E0B' },
    ];
    
    for (const course of courses) {
      await client.query(
        `INSERT INTO courses (user_id, name, code, credits, semester, color) 
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT DO NOTHING`,
        [userId, course.name, course.code, course.credits, course.semester, course.color]
      );
    }
    console.log('✅ Sample courses created');
    
    // Create sample chapters
    const chapters = [
      { courseCode: 'CS201', number: 1, title: 'Introduction to Algorithms', status: 'completed' },
      { courseCode: 'CS201', number: 2, title: 'Arrays & Linked Lists', status: 'completed' },
      { courseCode: 'CS201', number: 3, title: 'Stacks & Queues', status: 'in_progress' },
      { courseCode: 'CS201', number: 4, title: 'Trees & Graphs', status: 'pending' },
      { courseCode: 'CS301', number: 1, title: 'Relational Model', status: 'completed' },
      { courseCode: 'CS301', number: 2, title: 'SQL Fundamentals', status: 'in_progress' },
      { courseCode: 'CS350', number: 1, title: 'Process Management', status: 'pending' },
      { courseCode: 'CS401', number: 1, title: 'Network Architecture', status: 'pending' },
    ];
    
    for (const chapter of chapters) {
      const courseResult = await client.query('SELECT id FROM courses WHERE user_id = $1 AND code = $2', [userId, chapter.courseCode]);
      if (courseResult.rows.length > 0) {
        await client.query(
          `INSERT INTO chapters (course_id, user_id, chapter_number, title, status) 
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT DO NOTHING`,
          [courseResult.rows[0].id, userId, chapter.number, chapter.title, chapter.status]
        );
      }
    }
    console.log('✅ Sample chapters created');
    
    // Create sample vitality goals
    const goals = [
      { type: 'exercise', target: 150, unit: 'minutes', deadline: '2024-12-31' },
      { type: 'water', target: 8, unit: 'glasses', deadline: '2024-12-31' },
      { type: 'sleep', target: 8, unit: 'hours', deadline: '2024-12-31' },
      { type: 'steps', target: 10000, unit: 'steps', deadline: '2024-12-31' },
    ];
    
    for (const goal of goals) {
      await client.query(
        `INSERT INTO vitality_goals (user_id, type, target, unit, deadline) 
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT DO NOTHING`,
        [userId, goal.type, goal.target, goal.unit, goal.deadline]
      );
    }
    console.log('✅ Sample vitality goals created');
    
    // Create sample projects
    const projects = [
      { name: 'Final Year Project', description: 'AI-powered study planner', color: '#8B5CF6' },
      { name: 'Personal Website', description: 'Portfolio and blog', color: '#EC4899' },
      { name: 'Open Source Contribution', description: 'Contribute to React ecosystem', color: '#06B6D4' },
    ];
    
    for (const project of projects) {
      await client.query(
        `INSERT INTO projects (user_id, name, description, color) 
         VALUES ($1, $2, $3, $4)
         ON CONFLICT DO NOTHING`,
        [userId, project.name, project.description, project.color]
      );
    }
    console.log('✅ Sample projects created');
    
    // Create sample tasks
    const tasks = [
      { projectName: 'Final Year Project', title: 'Research paper review', status: 'done', priority: 'high' },
      { projectName: 'Final Year Project', title: 'Design system architecture', status: 'in_progress', priority: 'high' },
      { projectName: 'Final Year Project', title: 'Implement user authentication', status: 'todo', priority: 'medium' },
      { projectName: 'Personal Website', title: 'Design homepage layout', status: 'done', priority: 'medium' },
      { projectName: 'Personal Website', title: 'Set up CI/CD pipeline', status: 'todo', priority: 'low' },
      { projectName: 'Open Source Contribution', title: 'Find good first issues', status: 'in_progress', priority: 'medium' },
    ];
    
    for (const task of tasks) {
      const projectResult = await client.query('SELECT id FROM projects WHERE user_id = $1 AND name = $2', [userId, task.projectName]);
      if (projectResult.rows.length > 0) {
        await client.query(
          `INSERT INTO tasks (user_id, project_id, title, status, priority) 
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT DO NOTHING`,
          [userId, projectResult.rows[0].id, task.title, task.status, task.priority]
        );
      }
    }
    console.log('✅ Sample tasks created');
    
    await client.query('COMMIT');
    console.log('✅ Database seeded successfully!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Seeding failed:', error.message);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seedDatabase().catch(() => process.exit(1));