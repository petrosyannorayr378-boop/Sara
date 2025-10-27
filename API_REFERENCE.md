# 📚 SARA Bot - API Reference

## Overview

This document provides detailed API documentation for the SARA Bot system.

---

## 🔧 Core Classes

### 1. ArmenianBotsService

**Location**: `src/utils/armenianBots.js`  
**Lines**: 1736  
**Purpose**: Core SARA logic and autonomous learning

#### Constructor
```javascript
constructor(db)
```
- **Parameters**: 
  - `db` (Pool) - PostgreSQL connection pool

#### Key Properties
```javascript
activeBots: Map          // Active bot instances per user
botSchedules: Map        // Bot activity scheduling
botMemory: Map           // Conversation memory
botLearning: Map          // Learning data
nemesisUsers: Map         // Nemesis privileged users
geminiAI: GeminiAIService // AI service
webSearch: WebSearch     // Web search service
```

#### Main Methods

##### createActiveBot(userId, preferences)
Creates an active SARA bot for a user.

**Parameters**:
- `userId` (number)
- `preferences` (object, optional)

**Returns**: bot instance object

**Example**:
```javascript
const bot = armenianBots.createActiveBot(12345);
```

##### getBotResponse(userId, userMessage, context)
Gets SARA's response to user message.

**Parameters**:
- `userId` (number) - User Telegram ID
- `userMessage` (string) - User's message
- `context` (object, optional) - Additional context

**Returns**: Promise<string> - SARA's response

**Example**:
```javascript
const response = await armenianBots.getBotResponse(12345, "Բարեւ");
```

##### startContinuousLearning()
Starts autonomous learning cycles.

**Intervals**:
- Every 1 minute: Autonomous improvement
- Every 1 minute: Continuous learning
- Every 5 minutes: Deep learning
- Every 30 minutes: Knowledge creation

**Example**:
```javascript
armenianBots.startContinuousLearning();
```

##### saveLocalData()
Saves memory and learning data to JSON files.

**Saves to**:
- `data/sara_memory.json`
- `data/sara_learning.json`

##### loadLocalData()
Loads memory and learning data from JSON files.

##### webSearch(query)
Real web search using SerpAPI/DuckDuckGo.

**Parameters**:
- `query` (string) - Search query

**Returns**: Promise<string> - Search results

**Example**:
```javascript
const results = await armenianBots.webSearch("masturbation techniques");
```

---

### 2. GeminiAIService

**Location**: `src/utils/geminiAI.js`  
**Lines**: 1005  
**Purpose**: Gemini AI integration with caching

#### Constructor
```javascript
constructor()
```

#### Cache Configuration
```javascript
cache: NodeCache({ 
  stdTTL: 300,      // 5 minutes
  checkperiod: 60   // Check every 60s
})
```

#### Main Methods

##### generateRomanticResponse(botProfile, userMessage, context)
Generates romantic response with caching.

**Parameters**:
- `botProfile` (object) - Bot personality
- `userMessage` (string) - User message
- `context` (object) - Conversation context

**Returns**: Promise<string>

**Cache Key**: `romantic_{userMessage.substring(0, 50)}`

##### generateDeepResponse(botProfile, userMessage, context)
Generates deep/philosophical response.

**Parameters**:
- `botProfile` (object)
- `userMessage` (string)
- `context` (object)

**Returns**: Promise<string>

##### generateCreativeResponse(botProfile, userMessage, context)
Generates creative response.

##### generateGeneralResponse(botProfile, userMessage, context)
Generates general response.

##### generateSpontaneousMessage(botProfile, userMessage, context)
Generates spontaneous message for user.

---

### 3. BotController

**Location**: `src/controllers/BotController.js`  
**Lines**: 343  
**Purpose**: Main message handler

#### Constructor
```javascript
constructor(bot, pool, encryptionService)
```

**Parameters**:
- `bot` (TelegramBot) - Telegram bot instance
- `pool` (Pool) - Database connection pool
- `encryptionService` (EncryptionService) - Encryption service

#### Main Methods

##### handleMessage(msg)
Processes all incoming Telegram messages.

**Flow**:
1. Get or create user
2. Create SARA bot if doesn't exist
3. Get SARA's response
4. Handle image requests (Nemesis)
5. Send response
6. Perform reflection

**Example**:
```javascript
// Called automatically by Telegram bot
```

##### handleImageGeneration(chatId, prompt, botName)
Handles image generation for Nemesis users.

**Parameters**:
- `chatId` (number) - Chat ID
- `prompt` (string) - Image prompt
- `botName` (string) - Bot name

##### performReflection(userId, userMessage, botResponse, bot)
Performs SARA's self-reflection after response.

**Flow**:
1. Analyze response quality
2. Decide on style changes
3. Update personality
4. Save changes

---

### 4. User Model

**Location**: `src/models/User.js`  
**Lines**: 120  
**Purpose**: User data management

#### Constructor
```javascript
constructor(pool, encryptionService)
```

#### Methods

##### create(telegramId, userData)
Creates a new user with encryption.

**Parameters**:
- `telegramId` (number)
- `userData` (object) - User data

**Returns**: Promise<object> - Created user

**Encryption**: AES-256-CBC

##### findByTelegramId(telegramId)
Finds user by Telegram ID.

**Returns**: Promise<object|null> - User object or null

##### updateMask(telegramId, maskId, personality)
Updates user's mask/personality.

##### updateLocation(telegramId, location)
Updates user's location.

##### updateLastActive(telegramId)
Updates last active timestamp.

---

### 5. EncryptionService

**Location**: `src/utils/encryption.js`  
**Lines**: 45  
**Purpose**: AES-256-CBC encryption

#### Methods

##### encrypt(text)
Encrypts text using AES-256-CBC.

**Parameters**: `text` (string)

**Returns**: `string` - Encrypted IV:data

##### decrypt(encryptedText)
Decrypts encrypted text.

**Parameters**: `encryptedText` (string)

**Returns**: `string` - Decrypted text

##### generateAnonymousId()
Generates random anonymous ID.

**Returns**: `string` - 32-char hex string

---

### 6. WebSearch

**Location**: `src/utils/webSearch.js`  
**Purpose**: Real web search

#### Methods

##### search(query)
Searches the web for query.

**Parameters**: `query` (string)

**Returns**: Promise<object> - Search results

**Features**:
- SerpAPI integration (if API key set)
- DuckDuckGo fallback
- 1-hour cache TTL

---

## 🗄️ Database API

### Tables

#### users
```sql
SELECT * FROM users WHERE telegram_id = $1;
```

#### admin_logs
```sql
INSERT INTO admin_logs (user_id, message_content, message_type)
VALUES ($1, $2, $3);
```

#### bot_memory
```sql
SELECT memory_data, learning_data 
FROM bot_memory 
WHERE user_id = $1;
```

---

## 🔌 Admin API Endpoints

### GET /admin/stats
Get complete bot statistics.

**Authentication**: Header `x-admin-id`

**Response**:
```json
{
  "overview": {
    "totalUsers": 123,
    "activeUsers": 45,
    "totalMessages": 5678,
    "totalMeetings": 234,
    "completedMissions": 12
  },
  "maskStats": [...],
  "hourlyStats": [...]
}
```

### GET /admin/user/:userId/messages
Get all messages from a user.

**Parameters**: `userId` (route param)

**Response**:
```json
{
  "userInfo": {...},
  "messages": [...]
}
```

### GET /admin/export
Export all user data.

**Response**: CSV/JSON export

---

## 📡 Scheduled Tasks

### Daily Reports (20:00)
Automatically sends daily statistics to admin.

### Spontaneous Messages (Every 30 min)
Sends spontaneous messages to active users.

### Learning Cycles
- **1 min**: Autonomous improvement
- **1 min**: Continuous learning  
- **5 min**: Deep learning
- **30 min**: Knowledge creation

---

## 🔄 Data Persistence

### File-based (Primary)
- `data/sara_memory.json` - Conversation memory
- `data/sara_learning.json` - Learning data
- `data/sara_knowledge.json` - Knowledge base

### Database (Secondary)
- `bot_memory` table - Backup storage
- `users` table - User profiles
- `admin_logs` table - Admin logs

---

## 🚨 Error Handling

All major operations wrapped in try-catch:
- Database queries
- AI API calls
- File operations
- Scheduled intervals

---

**Document Version**: 1.0

