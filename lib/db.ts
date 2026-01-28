import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'sahayog_db',
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'postgres',
});

export async function query(text: string, params?: any[]): Promise<QueryResult> {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database error', error);
    throw error;
  }
}

export async function getUser(phoneNumber: string) {
  const res = await query('SELECT * FROM users WHERE phone_number = $1', [phoneNumber]);
  return res.rows[0];
}

export async function createUser(userData: any) {
  const { phone_number, name, language, state, district, block, village, latitude, longitude } = userData;
  const res = await query(
    `INSERT INTO users (phone_number, name, language, state, district, block, village, latitude, longitude)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [phone_number, name, language, state, district, block, village, latitude, longitude]
  );
  return res.rows[0];
}

export async function getWorkOpportunities(latitude: number, longitude: number, radiusKm: number = 50) {
  const res = await query(
    `SELECT * FROM work_opportunities 
     WHERE status = 'active'
     ORDER BY created_at DESC`,
    []
  );
  return res.rows;
}

export async function createGrievance(grievanceData: any) {
  const { user_id, allocation_id, title, description, category } = grievanceData;
  const res = await query(
    `INSERT INTO grievances (user_id, allocation_id, title, description, category)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [user_id, allocation_id, title, description, category]
  );
  return res.rows[0];
}

export async function getGrievances(userId: number) {
  const res = await query(
    `SELECT * FROM grievances WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId]
  );
  return res.rows;
}

export async function saveConversation(conversationData: any) {
  const { user_id, message_type, user_message, ai_response, language, confidence_score } = conversationData;
  const res = await query(
    `INSERT INTO conversations (user_id, message_type, user_message, ai_response, language, confidence_score)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [user_id, message_type, user_message, ai_response, language, confidence_score]
  );
  return res.rows[0];
}

export async function allocateJob(allocationData: any) {
  const { user_id, opportunity_id, allocation_score, fairness_explanation } = allocationData;
  const res = await query(
    `INSERT INTO job_allocations (user_id, opportunity_id, allocation_score, fairness_explanation)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [user_id, opportunity_id, allocation_score, fairness_explanation]
  );
  return res.rows[0];
}

export async function getSkillModules(language: string = 'hi') {
  const res = await query(
    `SELECT * FROM skill_modules WHERE language = $1 ORDER BY created_at DESC`,
    [language]
  );
  return res.rows;
}

export async function getGovernmentSchemes(state: string) {
  const res = await query(
    `SELECT * FROM government_schemes WHERE state = $1 OR state IS NULL ORDER BY created_at DESC`,
    [state]
  );
  return res.rows;
}

export default pool;
