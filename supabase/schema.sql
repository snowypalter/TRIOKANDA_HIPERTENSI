-- TensiCare Research Platform Database Schema
-- Created: 2026-11-28
-- Purpose: Store research data for hypertension education platform

-- ============================================================
-- 1. INFORMED CONSENT TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS informed_consent (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(10) UNIQUE NOT NULL,
  consent_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  agreed BOOLEAN DEFAULT FALSE,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for quick lookup by respondent code
CREATE INDEX IF NOT EXISTS idx_informed_consent_respondent_code 
ON informed_consent(respondent_code);

-- ============================================================
-- 2. RESPONDENT PROFILES TABLE (7 KOVARIAT ANCOVA)
-- ============================================================
CREATE TABLE IF NOT EXISTS respondent_profiles (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(10) UNIQUE NOT NULL,
  
  -- 7 KOVARIAT ANCOVA VARIABLES
  age INTEGER NOT NULL,
  gender CHAR(1) NOT NULL CHECK (gender IN ('M', 'F')),
  education VARCHAR(50) NOT NULL,
  occupation VARCHAR(100) NOT NULL,
  bp_medication BOOLEAN NOT NULL,
  bp_medication_duration VARCHAR(50),
  comorbidity VARCHAR(50) NOT NULL,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Foreign key
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

-- Index for quick lookup
CREATE INDEX IF NOT EXISTS idx_respondent_profiles_respondent_code 
ON respondent_profiles(respondent_code);

-- ============================================================
-- 3. QUESTIONNAIRE RESPONSES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS questionnaire_responses (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(10) NOT NULL,
  
  -- Question metadata
  questionnaire_type VARCHAR(50) NOT NULL CHECK (questionnaire_type IN ('pretest', 'posttest', 'sus')),
  question_id VARCHAR(50) NOT NULL,
  question_text TEXT,
  
  -- Response
  answer INTEGER NOT NULL CHECK (answer >= 1 AND answer <= 5),
  
  -- Timestamps
  start_time TIMESTAMP WITH TIME ZONE,
  end_time TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Foreign key
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

-- Index for quick lookup
CREATE INDEX IF NOT EXISTS idx_questionnaire_responses_respondent_code 
ON questionnaire_responses(respondent_code);

CREATE INDEX IF NOT EXISTS idx_questionnaire_responses_type 
ON questionnaire_responses(questionnaire_type);

-- ============================================================
-- 4. QUESTIONNAIRE SUMMARIES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS questionnaire_summaries (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(10) UNIQUE NOT NULL,
  
  -- PRETEST
  pretest_score INTEGER,
  pretest_start_time TIMESTAMP WITH TIME ZONE,
  pretest_end_time TIMESTAMP WITH TIME ZONE,
  pretest_duration_minutes INTEGER,
  
  -- POSTTEST
  posttest_score INTEGER,
  posttest_start_time TIMESTAMP WITH TIME ZONE,
  posttest_end_time TIMESTAMP WITH TIME ZONE,
  posttest_duration_minutes INTEGER,
  
  -- SUS (System Usability Scale)
  sus_score DECIMAL(5, 2),
  sus_interpretation VARCHAR(50),
  sus_start_time TIMESTAMP WITH TIME ZONE,
  sus_end_time TIMESTAMP WITH TIME ZONE,
  sus_duration_minutes INTEGER,
  
  -- Knowledge Gain
  knowledge_gain INTEGER,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Foreign key
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

-- Index for quick lookup
CREATE INDEX IF NOT EXISTS idx_questionnaire_summaries_respondent_code 
ON questionnaire_summaries(respondent_code);

-- ============================================================
-- 5. CHAT LOGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS chat_logs (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(10) NOT NULL,
  
  -- Message content
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  
  -- AI Response metadata
  model VARCHAR(50),
  tokens_used INTEGER,
  
  -- Timestamps
  message_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Foreign key
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

-- Index for quick lookup
CREATE INDEX IF NOT EXISTS idx_chat_logs_respondent_code 
ON chat_logs(respondent_code);

CREATE INDEX IF NOT EXISTS idx_chat_logs_timestamp 
ON chat_logs(message_timestamp);

-- ============================================================
-- 6. DOCUMENT SOURCES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS document_sources (
  id BIGSERIAL PRIMARY KEY,
  chat_log_id BIGINT NOT NULL,
  
  -- Document metadata
  document_title VARCHAR(255) NOT NULL,
  source_file_name VARCHAR(255) NOT NULL,
  relevance_snippet TEXT,
  
  -- Creation timestamp
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Foreign key
  FOREIGN KEY (chat_log_id) REFERENCES chat_logs(id) ON DELETE CASCADE
);

-- Index for quick lookup
CREATE INDEX IF NOT EXISTS idx_document_sources_chat_log_id 
ON document_sources(chat_log_id);

-- ============================================================
-- 7. RESEARCH SESSION TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS research_sessions (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(10) UNIQUE NOT NULL,
  
  -- Session metadata
  session_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  session_end TIMESTAMP WITH TIME ZONE,
  total_duration_minutes INTEGER,
  
  -- Steps completed
  step_1_completed BOOLEAN DEFAULT FALSE,
  step_2_completed BOOLEAN DEFAULT FALSE,
  step_3_completed BOOLEAN DEFAULT FALSE,
  step_4_completed BOOLEAN DEFAULT FALSE,
  step_5_completed BOOLEAN DEFAULT FALSE,
  step_6_completed BOOLEAN DEFAULT FALSE,
  
  -- Overall status
  status VARCHAR(50) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Foreign key
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

-- Index for quick lookup
CREATE INDEX IF NOT EXISTS idx_research_sessions_respondent_code 
ON research_sessions(respondent_code);

CREATE INDEX IF NOT EXISTS idx_research_sessions_status 
ON research_sessions(status);

-- ============================================================
-- 8. ADMIN USERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('admin', 'researcher', 'viewer')),
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Index
CREATE INDEX IF NOT EXISTS idx_admin_users_username 
ON admin_users(username);

CREATE INDEX IF NOT EXISTS idx_admin_users_email 
ON admin_users(email);

-- ============================================================
-- 9. EXPORT LOGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS export_logs (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(10) NOT NULL,
  
  -- Export metadata
  export_type VARCHAR(50) NOT NULL,
  file_name VARCHAR(255),
  file_size_bytes BIGINT,
  
  -- User who exported
  exported_by VARCHAR(100),
  
  -- Timestamp
  exported_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Foreign key
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

-- Index
CREATE INDEX IF NOT EXISTS idx_export_logs_respondent_code 
ON export_logs(respondent_code);

CREATE INDEX IF NOT EXISTS idx_export_logs_exported_at 
ON export_logs(exported_at);

-- ============================================================
-- VIEWS FOR ANALYTICS
-- ============================================================

-- View: Complete Research Data
CREATE OR REPLACE VIEW v_complete_research_data AS
SELECT 
  ic.respondent_code,
  ic.consent_date,
  rp.age,
  rp.gender,
  rp.education,
  rp.occupation,
  rp.bp_medication,
  rp.bp_medication_duration,
  rp.comorbidity,
  qs.pretest_score,
  qs.posttest_score,
  qs.knowledge_gain,
  qs.sus_score,
  qs.sus_interpretation,
  rs.session_start,
  rs.session_end,
  rs.total_duration_minutes,
  rs.status
FROM informed_consent ic
LEFT JOIN respondent_profiles rp ON ic.respondent_code = rp.respondent_code
LEFT JOIN questionnaire_summaries qs ON ic.respondent_code = qs.respondent_code
LEFT JOIN research_sessions rs ON ic.respondent_code = rs.respondent_code;

-- View: Research Statistics
CREATE OR REPLACE VIEW v_research_statistics AS
SELECT 
  COUNT(DISTINCT ic.respondent_code) as total_respondents,
  COUNT(CASE WHEN rs.status = 'completed' THEN 1 END) as completed_sessions,
  COUNT(CASE WHEN rs.status = 'in_progress' THEN 1 END) as in_progress_sessions,
  COUNT(CASE WHEN rs.status = 'abandoned' THEN 1 END) as abandoned_sessions,
  ROUND(AVG(qs.sus_score), 2) as avg_sus_score,
  ROUND(AVG(qs.knowledge_gain), 2) as avg_knowledge_gain,
  ROUND(AVG(rs.total_duration_minutes), 2) as avg_session_duration
FROM informed_consent ic
LEFT JOIN questionnaire_summaries qs ON ic.respondent_code = qs.respondent_code
LEFT JOIN research_sessions rs ON ic.respondent_code = rs.respondent_code;

-- ============================================================
-- Enable RLS (Row Level Security) if needed
-- ============================================================
ALTER TABLE informed_consent ENABLE ROW LEVEL SECURITY;
ALTER TABLE respondent_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE questionnaire_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE questionnaire_summaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE export_logs ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- Grants for public access (read-only on aggregated stats)
-- ============================================================
GRANT SELECT ON v_research_statistics TO authenticated;

-- ============================================================
-- Comments for documentation
-- ============================================================
COMMENT ON TABLE informed_consent IS 'Stores informed consent data for research participants';
COMMENT ON TABLE respondent_profiles IS 'Stores 7 kovariat ANCOVA variables for each respondent';
COMMENT ON TABLE questionnaire_responses IS 'Stores individual question responses (pretest, posttest, SUS)';
COMMENT ON TABLE questionnaire_summaries IS 'Stores summary scores for pretest, posttest, and SUS';
COMMENT ON TABLE chat_logs IS 'Stores all chatbot conversations';
COMMENT ON TABLE document_sources IS 'Stores document sources referenced in chatbot responses';
COMMENT ON TABLE research_sessions IS 'Tracks overall research session progress';
COMMENT ON TABLE admin_users IS 'Stores admin user credentials and permissions';
COMMENT ON TABLE export_logs IS 'Tracks CSV exports for audit purposes';

-- ============================================================
-- END OF SCHEMA
-- ============================================================
