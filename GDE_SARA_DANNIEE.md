# 🧠 Где SARA хранит данные

## 📍 Локация в проекте

SARA хранит данные в **3 JSON файлах** в папке `data/`:

```
📂 data/
   ├── sara_memory.json      ← Память разговоров
   ├── sara_learning.json    ← Изученные слова и темы
   └── sara_knowledge.json   ← Знания из интернета
```

**Полный путь**: `C:\Users\n3m3616\Desktop\aa\aa\data\`

## 📝 Код создания файлов

### 1. Инициализация (строки 26-29 в `src/utils/armenianBots.js`):
```javascript
this.dataDir = path.join(__dirname, '../../data');
this.memoryFile = path.join(this.dataDir, 'sara_memory.json');
this.learningFile = path.join(this.dataDir, 'sara_learning.json');
this.knowledgeFile = path.join(this.dataDir, 'sara_knowledge.json');
```

### 2. Автосоздание папки (строки 948-950):
```javascript
if (!this.fs.existsSync(this.dataDir)) {
  this.fs.mkdirSync(this.dataDir, { recursive: true });
}
```

### 3. Сохранение данных (строки 953-958):
```javascript
const memoryData = Object.fromEntries(this.botMemory);
this.fs.writeFileSync(this.memoryFile, JSON.stringify(memoryData, null, 2));

const learningData = Object.fromEntries(this.botLearning);
this.fs.writeFileSync(this.learningFile, JSON.stringify(learningData, null, 2));
```

## 🚀 Когда файлы создаются

Файлы создаются **автоматически** когда:
1. SARA отправляет первое сообщение пользователю
2. SARA изучает новые армянские слова
3. SARA делает веб-поиск
4. SARA сохраняет память разговора

## 📊 База данных (PostgreSQL)

SARA **также** хранит данные в БД:

**Таблица**: `bot_memory`
```sql
CREATE TABLE bot_memory (
  user_id BIGINT PRIMARY KEY,
  memory_data JSONB,
  learning_data JSONB,
  updated_at TIMESTAMP
);
```

## 🔍 Когда появятся файлы?

Запустите бота:
```bash
pnpm start
```

После первого сообщения пользователя файлы появятся в папке `data/`!

## 📁 Текущая структура

Сейчас папка `data/` пустая. Добавлен файл `.gitkeep` чтобы папка сохранилась в git.

