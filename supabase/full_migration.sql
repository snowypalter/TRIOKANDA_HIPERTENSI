-- ============================================================
-- TensiCare Platform - Full Schema Migration for Supabase
-- Target Database: PostgreSQL (Supabase)
-- ============================================================

-- 1. DROP OLD TABLES IF ANY (Clean Slate)
DROP VIEW IF EXISTS v_research_statistics CASCADE;
DROP VIEW IF EXISTS v_complete_research_data CASCADE;
DROP TABLE IF EXISTS export_logs CASCADE;
DROP TABLE IF EXISTS admin_users CASCADE;
DROP TABLE IF EXISTS research_sessions CASCADE;
DROP TABLE IF EXISTS document_sources CASCADE;
DROP TABLE IF EXISTS chat_logs CASCADE;
DROP TABLE IF EXISTS questionnaire_summaries CASCADE;
DROP TABLE IF EXISTS questionnaire_responses CASCADE;
DROP TABLE IF EXISTS respondent_profiles CASCADE;
DROP TABLE IF EXISTS informed_consent CASCADE;
DROP TABLE IF EXISTS test_attempts CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- 2. INFORMED CONSENT TABLE
CREATE TABLE informed_consent (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(50) UNIQUE NOT NULL,
  consent_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  agreed BOOLEAN DEFAULT FALSE,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_informed_consent_respondent_code ON informed_consent(respondent_code);

-- 3. RESPONDENT PROFILES TABLE (7 KOVARIAT ANCOVA)
CREATE TABLE respondent_profiles (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(50) UNIQUE NOT NULL,
  age INTEGER NOT NULL,
  gender CHAR(1) NOT NULL CHECK (gender IN ('M', 'F')),
  education VARCHAR(50) NOT NULL,
  occupation VARCHAR(100) NOT NULL,
  bp_medication BOOLEAN NOT NULL,
  bp_medication_duration VARCHAR(50),
  comorbidity VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

CREATE INDEX idx_respondent_profiles_respondent_code ON respondent_profiles(respondent_code);

-- 4. QUESTIONNAIRE RESPONSES TABLE
CREATE TABLE questionnaire_responses (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(50) NOT NULL,
  questionnaire_type VARCHAR(50) NOT NULL CHECK (questionnaire_type IN ('pretest', 'posttest', 'sus')),
  question_id VARCHAR(50) NOT NULL,
  question_text TEXT,
  answer INTEGER NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE,
  end_time TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

CREATE INDEX idx_questionnaire_responses_respondent_code ON questionnaire_responses(respondent_code);
CREATE INDEX idx_questionnaire_responses_type ON questionnaire_responses(questionnaire_type);

-- 5. QUESTIONNAIRE SUMMARIES TABLE
CREATE TABLE questionnaire_summaries (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(50) UNIQUE NOT NULL,
  pretest_score INTEGER,
  pretest_start_time TIMESTAMP WITH TIME ZONE,
  pretest_end_time TIMESTAMP WITH TIME ZONE,
  pretest_duration_minutes INTEGER,
  posttest_score INTEGER,
  posttest_start_time TIMESTAMP WITH TIME ZONE,
  posttest_end_time TIMESTAMP WITH TIME ZONE,
  posttest_duration_minutes INTEGER,
  sus_score DECIMAL(5, 2),
  sus_interpretation VARCHAR(50),
  sus_start_time TIMESTAMP WITH TIME ZONE,
  sus_end_time TIMESTAMP WITH TIME ZONE,
  sus_duration_minutes INTEGER,
  knowledge_gain INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

CREATE INDEX idx_questionnaire_summaries_respondent_code ON questionnaire_summaries(respondent_code);

-- 6. CHAT LOGS TABLE
CREATE TABLE chat_logs (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(50) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  model VARCHAR(50),
  tokens_used INTEGER,
  message_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

CREATE INDEX idx_chat_logs_respondent_code ON chat_logs(respondent_code);
CREATE INDEX idx_chat_logs_timestamp ON chat_logs(message_timestamp);

-- 7. DOCUMENT SOURCES TABLE
CREATE TABLE document_sources (
  id BIGSERIAL PRIMARY KEY,
  chat_log_id BIGINT NOT NULL,
  document_title VARCHAR(255) NOT NULL,
  source_file_name VARCHAR(255) NOT NULL,
  relevance_snippet TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (chat_log_id) REFERENCES chat_logs(id) ON DELETE CASCADE
);

CREATE INDEX idx_document_sources_chat_log_id ON document_sources(chat_log_id);

-- 8. RESEARCH SESSIONS TABLE
CREATE TABLE research_sessions (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(50) UNIQUE NOT NULL,
  session_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  session_end TIMESTAMP WITH TIME ZONE,
  total_duration_minutes INTEGER,
  step_1_completed BOOLEAN DEFAULT FALSE,
  step_2_completed BOOLEAN DEFAULT FALSE,
  step_3_completed BOOLEAN DEFAULT FALSE,
  step_4_completed BOOLEAN DEFAULT FALSE,
  step_5_completed BOOLEAN DEFAULT FALSE,
  step_6_completed BOOLEAN DEFAULT FALSE,
  status VARCHAR(50) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

CREATE INDEX idx_research_sessions_respondent_code ON research_sessions(respondent_code);
CREATE INDEX idx_research_sessions_status ON research_sessions(status);

-- 9. ADMIN USERS TABLE
CREATE TABLE admin_users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('admin', 'researcher', 'viewer')),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_admin_users_username ON admin_users(username);
CREATE INDEX idx_admin_users_email ON admin_users(email);

-- 10. EXPORT LOGS TABLE
CREATE TABLE export_logs (
  id BIGSERIAL PRIMARY KEY,
  respondent_code VARCHAR(50) NOT NULL,
  export_type VARCHAR(50) NOT NULL,
  file_name VARCHAR(255),
  file_size_bytes BIGINT,
  exported_by VARCHAR(100),
  exported_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (respondent_code) REFERENCES informed_consent(respondent_code) ON DELETE CASCADE
);

CREATE INDEX idx_export_logs_respondent_code ON export_logs(respondent_code);
CREATE INDEX idx_export_logs_exported_at ON export_logs(exported_at);

-- 11. ANALYTIC VIEWS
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

-- 12. PERMISSIONS (GRANT ACCESS TO ALL ROLES)
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO postgres, anon, authenticated, service_role;
