# SARA's Continuous Learning System

## Overview

SARA now has a comprehensive continuous learning system that allows her to:
- **Store knowledge in SQL database** for persistent, structured storage
- **Learn continuously** from web searches and research
- **Improve herself offline** even without internet connection
- **Self-reflect and improve** her knowledge base automatically
- **Track learning progress** and generate insights

## Key Features

### 🧠 SQL-Based Knowledge Storage
- **Structured storage** in PostgreSQL database
- **Topic categorization** and confidence scoring
- **Full-text search** capabilities
- **Learning progress tracking** per user
- **Knowledge statistics** and analytics

### 🔍 Web Search Integration
- **Automatic web searches** for learning topics
- **Multiple search engines** (SerpAPI, DuckDuckGo)
- **Intelligent query generation** based on user interactions
- **Source tracking** and confidence scoring
- **Caching** for performance optimization

### 💾 Offline Learning
- **Local knowledge storage** in JSON format
- **Continuous improvement** even without internet
- **Self-reflection** and insight generation
- **Learning history** tracking
- **Automatic content generation**

### 🔄 Continuous Learning Cycles
- **Automatic learning** every 2 hours
- **Task queue management** with priorities
- **Multiple learning methods** (web search, topic research, knowledge improvement)
- **Error handling** and retry mechanisms
- **Progress monitoring**

## Database Schema

The system creates several tables in PostgreSQL:

```sql
-- Knowledge topics
CREATE TABLE knowledge_topics (
  id SERIAL PRIMARY KEY,
  topic_name VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100),
  description TEXT,
  difficulty_level INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Knowledge entries
CREATE TABLE knowledge_entries (
  id SERIAL PRIMARY KEY,
  topic_id INTEGER REFERENCES knowledge_topics(id),
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  source_url TEXT,
  source_type VARCHAR(50),
  confidence_score DECIMAL(3,2) DEFAULT 0.5,
  learning_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Learning progress
CREATE TABLE learning_progress (
  id SERIAL PRIMARY KEY,
  user_id BIGINT,
  topic_id INTEGER REFERENCES knowledge_topics(id),
  mastery_level DECIMAL(3,2) DEFAULT 0.0,
  last_studied TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  study_count INTEGER DEFAULT 0,
  success_rate DECIMAL(3,2) DEFAULT 0.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, topic_id)
);

-- Learning tasks
CREATE TABLE learning_tasks (
  id SERIAL PRIMARY KEY,
  task_type VARCHAR(50) NOT NULL,
  topic_name VARCHAR(255),
  search_query TEXT,
  priority INTEGER DEFAULT 1,
  status VARCHAR(20) DEFAULT 'pending',
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  result_data JSONB,
  error_message TEXT
);
```

## API Endpoints

### Learning Statistics
```http
GET /admin/learning/stats
```
Returns comprehensive learning system statistics including:
- Total topics and knowledge entries
- Average confidence scores
- Active learners count
- Pending tasks
- Offline knowledge status
- Recent learning history

### Force Learning Cycle
```http
POST /admin/learning/force-cycle
```
Manually triggers a complete learning cycle including:
- Processing pending tasks
- Learning new topics
- Improving existing knowledge
- Generating offline content
- Self-reflection

### Add Learning Task
```http
POST /admin/learning/test-topic
Content-Type: application/json

{
  "topicName": "сексуальность и интимность",
  "searchQuery": "сексуальная психология современные исследования"
}
```
Adds new learning tasks to the queue.

### Get Knowledge by Topic
```http
GET /admin/learning/knowledge/{topic}
```
Retrieves all knowledge entries for a specific topic.

## Usage Examples

### Testing the System

1. **Run the test script:**
```bash
node test_sara_learning.js
```

2. **Run the demo:**
```bash
node demo_sara_learning.js
```

3. **Start the server:**
```bash
npm start
```

### Monitoring Learning Progress

```javascript
// Get learning statistics
const stats = await continuousLearning.sqlKnowledge.getKnowledgeStats();
console.log(`Total topics: ${stats.total_topics}`);
console.log(`Total entries: ${stats.total_entries}`);
console.log(`Average confidence: ${stats.avg_confidence}`);

// Get offline knowledge
const offlineKnowledge = continuousLearning.getAllOfflineKnowledge();
console.log(`Offline topics: ${Object.keys(offlineKnowledge.topics).length}`);
```

### Adding Learning Tasks Programmatically

```javascript
// Add topic research task
await continuousLearning.sqlKnowledge.addLearningTask(
  'topic_research', 
  'психология отношений', 
  null, 
  2
);

// Add web search task
await continuousLearning.sqlKnowledge.addLearningTask(
  'web_search', 
  null, 
  'сексуальная психология современные исследования', 
  1
);
```

## Learning Topics

SARA automatically learns about:
- **Психология отношений** (Relationship psychology)
- **Сексуальность и интимность** (Sexuality and intimacy)
- **Эмоциональная близость** (Emotional intimacy)
- **Коммуникация в отношениях** (Communication in relationships)
- **Армянская культура и традиции** (Armenian culture and traditions)
- **Современные отношения** (Modern relationships)
- **Психология личности** (Personality psychology)
- **Эмоциональный интеллект** (Emotional intelligence)
- **Сексуальное образование** (Sexual education)
- **Отношения и технологии** (Relationships and technology)

## Configuration

### Environment Variables
```bash
# Database connection
DATABASE_URL=postgresql://user:password@localhost:5432/sara_db

# Web search API (optional)
SERP_API_KEY=your_serpapi_key

# Telegram bot
TELEGRAM_BOT_TOKEN=your_bot_token
```

### Learning System Settings
- **Learning interval**: 2 hours (configurable)
- **Max offline entries per topic**: 20
- **Max learning history**: 50 entries
- **Default confidence score**: 0.5
- **Search delay between queries**: 1 second

## File Structure

```
src/
├── storage/
│   ├── sqlKnowledgeStorage.js    # SQL-based knowledge storage
│   ├── knowledge.js               # Legacy JSON storage
│   └── memory.js                  # User memory storage
├── bots/sara/
│   ├── continuousLearning.js      # Main learning system
│   ├── responses.js               # Enhanced responses with learning
│   ├── learning.js                # Legacy learning system
│   └── personality.js              # Personality traits
└── utils/
    └── webSearch.js               # Web search integration

data/
└── offline_knowledge.json         # Offline knowledge storage

test_sara_learning.js               # Comprehensive test suite
demo_sara_learning.js               # Interactive demo
```

## Benefits

### For Users
- **More intelligent responses** based on learned knowledge
- **Continuous improvement** in conversation quality
- **Personalized learning** based on user interactions
- **Offline capabilities** even without internet

### For Developers
- **Structured data storage** in SQL database
- **Comprehensive API** for monitoring and control
- **Extensible architecture** for adding new learning methods
- **Detailed logging** and error handling
- **Test suite** for validation

## Monitoring and Maintenance

### Health Checks
- Monitor learning cycle completion
- Check database connection status
- Verify web search API availability
- Track error rates and retry attempts

### Performance Optimization
- Database indexes for fast queries
- Caching for web search results
- Batch processing for learning tasks
- Memory management for offline storage

### Troubleshooting
- Check database permissions
- Verify API keys and endpoints
- Monitor disk space for offline storage
- Review learning task queue status

## Future Enhancements

- **Machine learning integration** for better topic suggestions
- **Multi-language support** for international users
- **Advanced analytics** and reporting
- **Integration with external knowledge bases**
- **Real-time learning** from user feedback
- **Collaborative learning** between bot instances

---

SARA's continuous learning system ensures she always stays up-to-date with the latest knowledge and can provide intelligent, informed responses to users while continuously improving her capabilities.
