-- SAHAYOG Database Schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  phone_number VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255),
  language VARCHAR(50) DEFAULT 'hi',
  literacy_level VARCHAR(50) DEFAULT 'illiterate',
  state VARCHAR(100),
  district VARCHAR(100),
  block VARCHAR(100),
  village VARCHAR(100),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  skills TEXT[],
  experience_years INT DEFAULT 0,
  is_disabled BOOLEAN DEFAULT FALSE,
  is_elderly BOOLEAN DEFAULT FALSE,
  is_marginalized BOOLEAN DEFAULT FALSE,
  picture_mode BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Conversations table
CREATE TABLE IF NOT EXISTS conversations (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  message_type VARCHAR(50),
  user_message TEXT,
  ai_response TEXT,
  language VARCHAR(50),
  confidence_score DECIMAL(3, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Work Opportunities table
CREATE TABLE IF NOT EXISTS work_opportunities (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  required_skills TEXT[],
  location VARCHAR(255),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  wage_per_day DECIMAL(10, 2),
  duration_days INT,
  start_date DATE,
  end_date DATE,
  employer_name VARCHAR(255),
  employer_phone VARCHAR(20),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Job Allocations table
CREATE TABLE IF NOT EXISTS job_allocations (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  opportunity_id INT NOT NULL REFERENCES work_opportunities(id),
  allocation_score DECIMAL(5, 2),
  fairness_explanation TEXT,
  status VARCHAR(50) DEFAULT 'allocated',
  accepted_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Grievances table
CREATE TABLE IF NOT EXISTS grievances (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  allocation_id INT REFERENCES job_allocations(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  status VARCHAR(50) DEFAULT 'open',
  priority VARCHAR(50) DEFAULT 'medium',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP,
  resolution_notes TEXT,
  escalation_level INT DEFAULT 0
);

-- Skill Development Modules table
CREATE TABLE IF NOT EXISTS skill_modules (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  duration_hours INT,
  language VARCHAR(50),
  video_url TEXT,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Skill Progress table
CREATE TABLE IF NOT EXISTS user_skill_progress (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  module_id INT NOT NULL REFERENCES skill_modules(id),
  progress_percentage INT DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Wellbeing Support table
CREATE TABLE IF NOT EXISTS wellbeing_support (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  support_type VARCHAR(100),
  content TEXT,
  resource_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Government Schemes table
CREATE TABLE IF NOT EXISTS government_schemes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  eligibility_criteria TEXT,
  benefits TEXT,
  application_url TEXT,
  state VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Scheme Applications table
CREATE TABLE IF NOT EXISTS user_scheme_applications (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  scheme_id INT NOT NULL REFERENCES government_schemes(id),
  status VARCHAR(50) DEFAULT 'pending',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  approved_at TIMESTAMP
);

-- Fraud Detection Logs table
CREATE TABLE IF NOT EXISTS fraud_detection_logs (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  activity_type VARCHAR(100),
  risk_score DECIMAL(5, 2),
  details TEXT,
  flagged BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone_number);
CREATE INDEX IF NOT EXISTS idx_users_location ON users(state, district);
CREATE INDEX IF NOT EXISTS idx_conversations_user ON conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_allocations_user ON job_allocations(user_id);
CREATE INDEX IF NOT EXISTS idx_grievances_user ON grievances(user_id);
CREATE INDEX IF NOT EXISTS idx_grievances_status ON grievances(status);
CREATE INDEX IF NOT EXISTS idx_grievances_created ON grievances(created_at);
