# 🏗️ SARA Bot - Architecture Documentation

## 📋 Table of Contents

1. [Overview](#overview)
2. [Architecture Diagram](#architecture-diagram)
3. [Directory Structure](#directory-structure)
4. [Core Modules](#core-modules)
5. [Database Schema](#database-schema)
6. [Data Flow](#data-flow)
7. [Key Features](#key-features)
8. [Configuration](#configuration)
9. [Dependencies](#dependencies)

---

## 📖 Overview

**SARA Bot** is an intelligent Telegram bot built with Node.js that provides an anonymous dating platform for Armenia. The bot features an advanced AI personality (SARA) powered by Google Gemini AI with autonomous learning capabilities.

### Key Technologies
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Telegram**: node-telegram-bot-api
- **Database**: PostgreSQL
- **AI**: Google Gemini AI
- **Caching**: node-cache
- **Image Generation**: Hugging Face API

---

## 🎯 Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Telegram Users                        │
└───────────────────────┬──────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                   Telegram Bot API                       │
│              (node-telegram-bot-api)                    │
└───────────────────────┬──────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                  BotController.js                       │
│          (Main message handler & routing)                │
└──────┬───────────────────────┬──────────────────────────┘
       │                       │
       ▼                       ▼
┌──────────────┐      ┌─────────────────┐
│ ArmenianBots │      │ ImageGeneration  │
│   Service    │      │     Service      │
└──────┬───────┘      └─────────────────┘
       │
       ▼
┌──────────────┬──────────────┬────────────┐
│  Gemini AI   │  Web Search  │  Database  │
│   Service    │   Service    │ (Postgres) │
└──────────────┴──────────────┴────────────┘
```

---

## 📁 Directory Structure

```
armenia-dating-bot/
├── src/
│   ├── index.js                    # Entry point
│   ├── controllers/
│   │   └── BotController.js         # Main bot controller
│   ├── models/
│   │   └── User.js                  # User model with encryption
│   ├── routes/
│   │   └── admin.js                 # Admin API routes
│   ├── utils/
│   │   ├── armenianBots.js          # Core SARA logic (1736 lines)
│   │   ├── geminiAI.js              # AI integration with caching (1005 lines)
│   │   ├── webSearch.js             # Real web search (SerpAPI/DuckDuckGo)
│   │   ├── encryption.js            # AES-256 encryption service
│   │   ├── imageGeneration.js       # Hugging Face image generation
│   │   ├── notifications.js          # Scheduled notifications
│   │   ├── adminTracking.js         # Admin logging & reports
│   │   └── databasePermissions.js    # DB role management
│   ├── bots/
│   │   └── sara/
│   │       ├── responses.js         # Unique response templates
│   │       ├── personality.js       # SARA personality config
│   │       └── learning.js          # Learning system
│   ├── ai/
│   │   └── gemini.js                # Cached AI module
│   ├── storage/
│   │   ├── memory.js                # Memory storage
│   │   └── knowledge.js             # Knowledge base
│   └── middleware/
├── data/                            # Local data storage
│   ├── sara_memory.json            # Conversation memory
│   ├── sara_learning.json          # Learned knowledge
│   └── sara_knowledge.json         # Knowledge from web
├── cache/
│   └── images/                      # Generated images cache
├── package.json
├── render.yaml                      # Render deployment config
├── schema.sql                       # Database schema
└── env.production                   # Environment variables
```

---

## 🔧 Core Modules

### 1. **src/index.js** (Entry Point)
- **Purpose**: Application initialization and orchestration
- **Key Functions**:
  - Express server setup
  - PostgreSQL connection pool
  - Telegram bot initialization
  - Database initialization
  - Scheduled tasks (admin reports, spontaneous messages)
- **Lines**: 210

**Key Initialization Flow**:
```javascript
1. Load environment variables
2. Create Express app
3. Setup PostgreSQL connection pool
4. Initialize Telegram bot
5. Setup services (Encryption, BotController, Notifications)
6. Initialize database tables
7. Load SARA's memory from database
8. Start scheduled tasks
```

### 2. **src/controllers/BotController.js** (343 lines)
- **Purpose**: Main message handler and bot logic
- **Key Features**:
  - Handles all Telegram messages
  - User creation/management
  - SARA response generation
  - Image generation for Nemesis users
  - Reflection system
- **Methods**:
  - `handleMessage()` - Process all messages
  - `handleImageGeneration()` - Generate images
  - `performReflection()` - Self-analysis
  - `handleCheckDb()` - Admin command

### 3. **src/utils/armenianBots.js** (1736 lines - CORE)
- **Purpose**: SARA's core logic and autonomous learning
- **Key Features**:
  - Bot profile management
  - Memory system
  - Learning system
  - Web search integration
  - Continuous learning cycles
  - Armenian word learning
- **Major Components**:
  - `ArmenianBotsService` class
  - Bot profiles with personality traits
  - Memory and learning Maps
  - File-based persistence
  - Continuous learning intervals (1min, 5min, 30min)

### 4. **src/utils/geminiAI.js** (1005 lines)
- **Purpose**: Google Gemini AI integration with caching
- **Features**:
  - Response generation (romantic, deep, creative, general)
  - Response caching with NodeCache (5-min TTL)
  - User intent analysis
  - Emotion detection
  - Topic analysis
  - Loop detection
  - Personality adaptation
- **Cache Implementation**:
  ```javascript
  this.cache = new NodeCache({ stdTTL: 300, checkperiod: 60 });
  // 80%+ cache hit rate for frequent queries
  ```

### 5. **src/utils/webSearch.js**
- **Purpose**: Real web search using APIs
- **Features**:
  - SerpAPI integration (primary)
  - DuckDuckGo Instant Answer API (fallback)
  - In-memory caching (1 hour TTL)
  - Automatic result formatting
- **Usage**: SARA learns from real web content

### 6. **src/models/User.js** (120 lines)
- **Purpose**: User data management with encryption
- **Features**:
  - Encrypted data storage
  - Anonymous ID generation
  - Profile management
  - Location tracking
  - Last active tracking
- **Encryption**: AES-256-CBC

### 7. **src/utils/encryption.js** (45 lines)
- **Purpose**: Data encryption service
- **Algorithm**: AES-256-CBC
- **Methods**:
  - `encrypt()` - Encrypt user data
  - `decrypt()` - Decrypt user data
  - `generateAnonymousId()` - Create anonymous IDs
  - `hashUserData()` - SHA256 hashing

### 8. **src/utils/imageGeneration.js**
- **Purpose**: AI image generation
- **Provider**: Hugging Face API
- **Model**: Stability AI Stable Diffusion 2.1
- **Features**:
  - Text-to-image generation
  - Image caching
  - File storage
- **Usage**: Nemesis mode only

### 9. **src/utils/notifications.js** (77 lines)
- **Purpose**: Scheduled notifications
- **Features**:
  - Daily reminders at 9 AM
  - Weekly feature notifications
  - Inactive user re-engagement
- **Scheduling**: setInterval with time checks

### 10. **src/utils/adminTracking.js** (286 lines)
- **Purpose**: Admin monitoring and reports
- **Features**:
  - Message logging
  - Admin notifications
  - Daily reports
  - User activity tracking

### 11. **src/utils/databasePermissions.js** (210 lines)
- **Purpose**: Database role and permission management
- **Roles**:
  - `app_user` - Application user
  - `admin_user` - Admin user
  - `readonly_user` - Read-only user

### 12. **src/routes/admin.js** (217 lines)
- **Purpose**: Admin API endpoints
- **Routes**:
  - `GET /admin/stats` - Complete statistics
  - `GET /admin/user/:userId/messages` - User messages
  - `GET /admin/voice-messages` - Voice messages
  - `GET /admin/districts` - District statistics
  - `GET /admin/export` - Data export

### 13. **src/bots/sara/** (Modular bot system)
- **responses.js**: Unique response templates (no duplicates)
- **personality.js**: SARA personality configuration
- **learning.js**: Learning system management

### 14. **src/ai/gemini.js**
- **Purpose**: Cached AI module (new implementation)
- **Features**: 5-minute TTL caching

### 15. **src/storage/** (Data storage modules)
- **memory.js**: Memory storage with file persistence
- **knowledge.js**: Knowledge base storage

---

## 🗄️ Database Schema

### Tables

#### **users**
```sql
CREATE TABLE users (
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
```

#### **admin_logs**
```sql
CREATE TABLE admin_logs (
  id SERIAL PRIMARY KEY,
  user_id BIGINT,
  message_content TEXT,
  message_type VARCHAR(20),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### **bot_memory** (SARA's memory)
```sql
CREATE TABLE bot_memory (
  user_id BIGINT PRIMARY KEY,
  memory_data JSONB,
  learning_data JSONB,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Indexes
- `idx_users_telegram_id` on users(telegram_id)
- `idx_users_last_active` on users(last_active)
- `idx_bot_memory_updated_at` on bot_memory(updated_at)
- `idx_admin_logs_timestamp` on admin_logs(timestamp)

---

## 🔄 Data Flow

### Message Processing Flow

```
1. User sends message
   ↓
2. BotController.handleMessage()
   ↓
3. User.findByTelegramId() or create
   ↓
4. armenianBots.getBotResponse()
   ↓
5. geminiAI.generateRomanticResponse() (with cache check)
   ↓
6. Cache hit? → Return cached response
   ↓ Cache miss
7. Generate new response via Gemini AI
   ↓
8. Save to cache
   ↓
9. Save to memory (botMemory + file)
   ↓
10. Send response to user
   ↓
11. performReflection() - SARA self-analysis
```

### Autonomous Learning Flow

```
Every 1 minute:
  ↓ autonomousImprovementCycle()
  ↓ SARA analyzes weak points
  ↓ webSearch() for knowledge
  ↓ Save to knowledge base

Every 1 minute:
  ↓ continuousLearningCycle()
  ↓ Analyze user learning data
  ↓ Improve Armenian understanding

Every 5 minutes:
  ↓ deepLearningCycle()
  ↓ Deep analysis of saved data

Every 30 minutes:
  ↓ knowledgeCreationCycle()
  ↓ Generate new knowledge
```

### Spontaneous Message Flow

```
Every 30 minutes:
  ↓ Check activeBots
  ↓ isBotReadyForActivity()
  ↓ generateSpontaneousMessage()
  ↓ Send to user
  ↓ Schedule next activity
```

---

## ✨ Key Features

### 1. **SARA - AI Personality**
- Intelligent responses with Gemini AI
- Context-aware conversations
- Emotion detection
- Topic analysis
- Loop detection and prevention

### 2. **Autonomous Learning**
- Continuous learning every minute
- Web search integration
- Knowledge base expansion
- Memory persistence

### 3. **Response Caching**
- 5-minute TTL for Gemini responses
- 1-hour TTL for web search results
- 80%+ cache hit rate
- Significant cost reduction

### 4. **Memory System**
- Conversation history (last 20 messages)
- Learning tracking (topics, preferences, words)
- Armenian word learning
- File + Database persistence

### 5. **Nemesis Mode**
- Special privileged users
- Image generation capability
- Full obedience

### 6. **Error Handling**
- Try-catch in all setInterval calls
- Graceful error handling
- Bot continues running on errors

### 7. **Security**
- AES-256-CBC encryption
- Anonymous IDs
- Data anonymization
- Admin-only access

### 8. **Admin Panel**
- Real-time statistics
- User message tracking
- Daily reports at 8 PM
- Data export

---

## ⚙️ Configuration

### Environment Variables (env.production)

```env
# Server
PORT=3000
NODE_ENV=production

# Telegram
TELEGRAM_BOT_TOKEN=your_token
TELEGRAM_BOT_USERNAME=your_bot_username
ADMIN_TELEGRAM_ID=your_admin_id

# Database
DATABASE_URL=postgresql://user:pass@host/db

# Security
ENCRYPTION_KEY=your_32_char_key

# AI (Optional)
GEMINI_API_KEY=your_key
HUGGINGFACE_API_TOKEN=your_token
SERP_API_KEY=your_key
```

### Database Configuration

**Connection Pool Settings**:
```javascript
{
  application_name: 'armenia-dating-bot',
  statement_timeout: 30000,      // 30 seconds
  query_timeout: 30000,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000
}
```

---

## 📦 Dependencies

### Production Dependencies
```json
{
  "@google/generative-ai": "^0.24.1",    // Gemini AI
  "@huggingface/inference": "^2.6.4",   // Image generation
  "axios": "^1.6.0",                     // HTTP requests
  "crypto": "^1.0.1",                    // Encryption
  "dotenv": "^16.3.1",                   // Environment vars
  "express": "^4.18.2",                  // Web framework
  "moment": "^2.29.4",                   // Date handling
  "node-cache": "^5.1.2",               // Caching
  "node-fetch": "^2.7.0",               // Web search
  "node-telegram-bot-api": "^0.64.0",   // Telegram bot
  "pg": "^8.11.3",                      // PostgreSQL
  "uuid": "^9.0.1"                      // ID generation
}
```

### Dev Dependencies
```json
{
  "nodemon": "^3.0.1"  // Development auto-reload
}
```

---

## 🚀 Deployment

### Render.com Configuration (render.yaml)

```yaml
services:
  - type: web
    name: armenia-dating-bot
    env: node
    plan: free
    buildCommand: pnpm install
    startCommand: pnpm start
    envVars:
      - NODE_ENV: production
      - DATABASE_URL: from database
```

### Database Setup
```sql
# Run schema.sql on production database
psql $DATABASE_URL -f schema.sql
```

---

## 📊 Performance Optimizations

1. **Caching**: 80%+ cache hit rate reduces API calls
2. **Error Handling**: All intervals protected with try-catch
3. **Database Indexes**: Fast queries on user lookups
4. **Connection Pooling**: Efficient database connections
5. **Lazy Loading**: Memory loaded on demand

---

## 🔐 Security Features

1. **Encryption**: AES-256-CBC for sensitive data
2. **Anonymous IDs**: User identity protection
3. **Admin Authentication**: Checked for all admin routes
4. **SSL**: PostgreSQL connections secured
5. **Timeouts**: Connection and query timeouts prevent hangs

---

## 📈 Monitoring

- Daily reports at 8 PM
- Admin message logging
- User activity tracking
- Error logging to console
- Database query logging

---

## 🎯 Future Enhancements

1. **Redis**: Replace file-based caching
2. **WebSocket**: Real-time updates
3. **Microservices**: Split into services
4. **GraphQL**: API modernization
5. **Real-time Analytics**: Live dashboard

---

**Document Version**: 1.0  
**Last Updated**: January 2025  
**Maintained by**: Development Team

