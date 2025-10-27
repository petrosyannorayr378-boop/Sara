-- Database schema for SARA Bot
-- Run this to set up the database structure

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  telegram_id BIGINT UNIQUE NOT NULL,
  encrypted_data TEXT,
  anonymous_id VARCHAR(50),
  mask_id VARCHAR(50),
  current_personality TEXT,
  location VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admin logs
CREATE TABLE IF NOT EXISTS admin_logs (
  id SERIAL PRIMARY KEY,
  user_id BIGINT,
  message_content TEXT,
  message_type VARCHAR(20),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bot memory (SARA's memory)
CREATE TABLE IF NOT EXISTS bot_memory (
  user_id BIGINT PRIMARY KEY,
  memory_data JSONB,
  learning_data JSONB,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bot learning progress
CREATE TABLE IF NOT EXISTS bot_learning (
  user_id BIGINT PRIMARY KEY,
  armenian_words JSONB,
  topics JSONB,
  preferences JSONB,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Advanced Learning System Tables

-- Knowledge topics
CREATE TABLE IF NOT EXISTS knowledge_topics (
  id SERIAL PRIMARY KEY,
  topic_name VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100),
  description TEXT,
  difficulty_level INTEGER DEFAULT 1,
  intelligence_score DECIMAL(3,2) DEFAULT 0.5,
  learning_priority INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Knowledge entries
CREATE TABLE IF NOT EXISTS knowledge_entries (
  id SERIAL PRIMARY KEY,
  topic_id INTEGER REFERENCES knowledge_topics(id),
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  source_url TEXT,
  source_type VARCHAR(50),
  confidence_score DECIMAL(3,2) DEFAULT 0.5,
  learning_method VARCHAR(50),
  intelligence_impact DECIMAL(3,2) DEFAULT 0.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Learning progress
CREATE TABLE IF NOT EXISTS learning_progress (
  id SERIAL PRIMARY KEY,
  user_id BIGINT,
  topic_id INTEGER REFERENCES knowledge_topics(id),
  mastery_level DECIMAL(3,2) DEFAULT 0.0,
  last_studied TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  study_count INTEGER DEFAULT 0,
  success_rate DECIMAL(3,2) DEFAULT 0.0,
  intelligence_growth DECIMAL(3,2) DEFAULT 0.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, topic_id)
);

-- Learning tasks
CREATE TABLE IF NOT EXISTS learning_tasks (
  id SERIAL PRIMARY KEY,
  task_type VARCHAR(50) NOT NULL,
  topic_name VARCHAR(255),
  search_query TEXT,
  priority INTEGER DEFAULT 1,
  status VARCHAR(20) DEFAULT 'pending',
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  result_data JSONB,
  error_message TEXT,
  intelligence_boost DECIMAL(3,2) DEFAULT 0.0
);

-- Learning metadata
CREATE TABLE IF NOT EXISTS learning_metadata (
  id SERIAL PRIMARY KEY,
  knowledge_entry_id INTEGER REFERENCES knowledge_entries(id),
  task_type VARCHAR(50),
  learning_method VARCHAR(50),
  sources JSONB,
  confidence DECIMAL(3,2),
  insights_count INTEGER DEFAULT 0,
  applications_count INTEGER DEFAULT 0,
  contradictions_count INTEGER DEFAULT 0,
  intelligence_impact DECIMAL(3,2) DEFAULT 0.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Intelligence metrics
CREATE TABLE IF NOT EXISTS intelligence_metrics (
  id SERIAL PRIMARY KEY,
  knowledge_depth DECIMAL(3,2) DEFAULT 0.0,
  response_quality DECIMAL(3,2) DEFAULT 0.0,
  learning_speed DECIMAL(3,2) DEFAULT 0.0,
  adaptation_rate DECIMAL(3,2) DEFAULT 0.0,
  creativity_index DECIMAL(3,2) DEFAULT 0.0,
  emotional_intelligence DECIMAL(3,2) DEFAULT 0.0,
  overall_iq DECIMAL(3,2) DEFAULT 0.0,
  growth_rate DECIMAL(5,2) DEFAULT 0.0,
  measured_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Learning patterns
CREATE TABLE IF NOT EXISTS learning_patterns (
  id SERIAL PRIMARY KEY,
  pattern_type VARCHAR(50) NOT NULL,
  pattern_data JSONB,
  success_rate DECIMAL(3,2) DEFAULT 0.0,
  frequency INTEGER DEFAULT 0,
  last_used TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Real-time learning sources
CREATE TABLE IF NOT EXISTS learning_sources (
  id SERIAL PRIMARY KEY,
  source_name VARCHAR(100) UNIQUE NOT NULL,
  source_type VARCHAR(50),
  reliability_score DECIMAL(3,2) DEFAULT 0.5,
  last_used TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  success_count INTEGER DEFAULT 0,
  failure_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Conversation analysis
CREATE TABLE IF NOT EXISTS conversation_analysis (
  id SERIAL PRIMARY KEY,
  user_id BIGINT,
  message_type VARCHAR(50),
  topic VARCHAR(255),
  sentiment_score DECIMAL(3,2),
  learning_opportunity_score DECIMAL(3,2),
  response_effectiveness DECIMAL(3,2),
  intelligence_contribution DECIMAL(3,2),
  analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Knowledge synthesis
CREATE TABLE IF NOT EXISTS knowledge_synthesis (
  id SERIAL PRIMARY KEY,
  synthesis_topic VARCHAR(255),
  related_topics JSONB,
  core_insights JSONB,
  practical_applications JSONB,
  contradictions JSONB,
  confidence DECIMAL(3,2),
  intelligence_boost DECIMAL(3,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Advanced learning sessions
CREATE TABLE IF NOT EXISTS learning_sessions (
  id SERIAL PRIMARY KEY,
  session_type VARCHAR(50),
  topics_learned JSONB,
  knowledge_gained INTEGER DEFAULT 0,
  intelligence_improvement DECIMAL(3,2) DEFAULT 0.0,
  duration_minutes INTEGER DEFAULT 0,
  success_rate DECIMAL(3,2) DEFAULT 0.0,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

-- Personality snapshots
CREATE TABLE IF NOT EXISTS personality_snapshots (
  id SERIAL PRIMARY KEY,
  traits JSONB,
  overall_personality JSONB,
  evolution_rate DECIMAL(5,2) DEFAULT 0.0,
  stability_score DECIMAL(3,2) DEFAULT 0.0,
  growth_rate DECIMAL(5,2) DEFAULT 0.0,
  adaptation_rate DECIMAL(3,2) DEFAULT 0.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Personality evolution events
CREATE TABLE IF NOT EXISTS personality_evolution_events (
  id SERIAL PRIMARY KEY,
  event_type VARCHAR(50),
  trigger_type VARCHAR(50),
  traits_affected JSONB,
  impact_strength DECIMAL(3,2),
  evolution_data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_telegram_id ON users(telegram_id);
CREATE INDEX IF NOT EXISTS idx_users_last_active ON users(last_active);
CREATE INDEX IF NOT EXISTS idx_bot_memory_updated_at ON bot_memory(updated_at);
CREATE INDEX IF NOT EXISTS idx_admin_logs_timestamp ON admin_logs(timestamp);

-- Advanced learning indexes
CREATE INDEX IF NOT EXISTS idx_knowledge_topics_category ON knowledge_topics(category);
CREATE INDEX IF NOT EXISTS idx_knowledge_topics_intelligence_score ON knowledge_topics(intelligence_score);
CREATE INDEX IF NOT EXISTS idx_knowledge_entries_topic_id ON knowledge_entries(topic_id);
CREATE INDEX IF NOT EXISTS idx_knowledge_entries_confidence ON knowledge_entries(confidence_score);
CREATE INDEX IF NOT EXISTS idx_knowledge_entries_intelligence_impact ON knowledge_entries(intelligence_impact);
CREATE INDEX IF NOT EXISTS idx_learning_progress_user_id ON learning_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_progress_mastery_level ON learning_progress(mastery_level);
CREATE INDEX IF NOT EXISTS idx_learning_tasks_status ON learning_tasks(status);
CREATE INDEX IF NOT EXISTS idx_learning_tasks_priority ON learning_tasks(priority);
CREATE INDEX IF NOT EXISTS idx_intelligence_metrics_measured_at ON intelligence_metrics(measured_at);
CREATE INDEX IF NOT EXISTS idx_intelligence_metrics_overall_iq ON intelligence_metrics(overall_iq);
CREATE INDEX IF NOT EXISTS idx_learning_patterns_pattern_type ON learning_patterns(pattern_type);
CREATE INDEX IF NOT EXISTS idx_learning_sources_reliability ON learning_sources(reliability_score);
CREATE INDEX IF NOT EXISTS idx_conversation_analysis_user_id ON conversation_analysis(user_id);
CREATE INDEX IF NOT EXISTS idx_conversation_analysis_analyzed_at ON conversation_analysis(analyzed_at);
CREATE INDEX IF NOT EXISTS idx_knowledge_synthesis_confidence ON knowledge_synthesis(confidence);
CREATE INDEX IF NOT EXISTS idx_learning_sessions_session_type ON learning_sessions(session_type);
CREATE INDEX IF NOT EXISTS idx_learning_sessions_started_at ON learning_sessions(started_at);

-- Full-text search indexes
CREATE INDEX IF NOT EXISTS idx_knowledge_entries_content_fts ON knowledge_entries USING gin(to_tsvector('english', content));
CREATE INDEX IF NOT EXISTS idx_knowledge_entries_title_fts ON knowledge_entries USING gin(to_tsvector('english', title));
CREATE INDEX IF NOT EXISTS idx_knowledge_topics_name_fts ON knowledge_topics USING gin(to_tsvector('english', topic_name));

-- Insert initial learning sources
INSERT INTO learning_sources (source_name, source_type, reliability_score) VALUES
('academic_papers', 'research', 0.9),
('research_databases', 'research', 0.9),
('psychological_studies', 'research', 0.8),
('news_articles', 'media', 0.7),
('cultural_sources', 'cultural', 0.7),
('forums', 'community', 0.6),
('blogs', 'personal', 0.6),
('social_media', 'social', 0.5)
ON CONFLICT (source_name) DO NOTHING;

-- Insert initial learning patterns
INSERT INTO learning_patterns (pattern_type, pattern_data, success_rate) VALUES
('web_search_learning', '{"method": "web_search", "sources": ["academic_papers", "research_databases"]}', 0.8),
('topic_research', '{"method": "topic_research", "depth": "comprehensive"}', 0.7),
('knowledge_synthesis', '{"method": "synthesis", "topics": 3}', 0.6),
('adaptive_learning', '{"method": "adaptive", "personalization": true}', 0.75)
ON CONFLICT DO NOTHING;

