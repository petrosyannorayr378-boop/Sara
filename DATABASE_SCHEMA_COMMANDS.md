# 🗄️ Команды для просмотра схемы базы данных SARA в реальном времени

## 📋 Пошаговая инструкция

### 1. Настройка базы данных
```bash
# Установите переменную окружения DATABASE_URL
set DATABASE_URL=postgresql://username:password@localhost:5432/sara_db

# Или создайте файл .env с содержимым:
# DATABASE_URL=postgresql://username:password@localhost:5432/sara_db
```

### 2. Запуск сервера
```bash
# В первом терминале
npm start
```

### 3. Просмотр схемы базы данных

#### Простой просмотр схемы:
```bash
node show_schema.js
```

#### Просмотр в реальном времени:
```bash
node view_database_schema.js
```

#### Полный тест системы:
```bash
node test_advanced_sara_learning.js
```

#### Демо обучения:
```bash
node demo_sara_learning.js
```

## 🌐 API Endpoints для мониторинга

### Основные endpoints:
- `GET /admin/stats` - Общая статистика
- `GET /admin/learning/stats` - Статистика обучения
- `GET /admin/ai-learning/intelligence` - Метрики интеллекта
- `GET /admin/realtime-learning/status` - Статус реального времени
- `GET /admin/personality/current` - Текущая личность
- `GET /admin/sara/complete-status` - Полный статус всех систем

### Команды для тестирования API:
```bash
# Проверка статуса сервера
curl http://localhost:3000/admin/stats

# Полный статус всех систем
curl http://localhost:3000/admin/sara/complete-status

# Метрики интеллекта
curl http://localhost:3000/admin/ai-learning/intelligence

# Принудительное повышение интеллекта
curl -X POST http://localhost:3000/admin/ai-learning/boost-intelligence
```

## 🗄️ Структура базы данных

### Основные таблицы:
- `users` - Пользователи
- `bot_memory` - Память бота
- `knowledge_topics` - Темы знаний
- `knowledge_entries` - Записи знаний
- `learning_progress` - Прогресс обучения
- `learning_tasks` - Задачи обучения
- `intelligence_metrics` - Метрики интеллекта
- `personality_snapshots` - Снимки личности
- `learning_sources` - Источники обучения
- `conversation_analysis` - Анализ разговоров

### Индексы:
- Полнотекстовый поиск по содержимому
- Индексы по датам и идентификаторам
- Индексы по метрикам интеллекта

## 🚀 Быстрый старт

### Windows (PowerShell):
```powershell
# 1. Установите DATABASE_URL
$env:DATABASE_URL = "postgresql://username:password@localhost:5432/sara_db"

# 2. Запустите сервер
npm start

# 3. В новом терминале просмотрите схему
node view_database_schema.js
```

### Windows (CMD):
```cmd
# 1. Установите DATABASE_URL
set DATABASE_URL=postgresql://username:password@localhost:5432/sara_db

# 2. Запустите сервер
npm start

# 3. В новом терминале просмотрите схему
node view_database_schema.js
```

## 📊 Что вы увидите

### В реальном времени:
- 🗄️ **Схема базы данных** - все таблицы и колонки
- 📊 **Статистика таблиц** - количество записей
- 🔍 **Индексы** - все индексы базы данных
- 🕒 **Последние данные** - свежие записи
- 🚀 **Статус систем обучения** - все активные системы
- 🧠 **Метрики интеллекта** - IQ, глубина знаний, качество ответов
- ⚡ **Обучение в реальном времени** - статус источников
- 🎭 **Личность** - текущие черты и эволюция

### Обновление каждые 5 секунд:
- Автоматическое обновление данных
- Отображение изменений в реальном времени
- Мониторинг всех систем SARA

## ⚠️ Требования

1. **PostgreSQL** должен быть запущен
2. **DATABASE_URL** должен быть настроен
3. **Node.js** и **npm** должны быть установлены
4. **Сервер** должен быть запущен (`npm start`)

## 🎯 Результат

После запуска `node view_database_schema.js` вы увидите:
- Полную схему базы данных SARA
- Статистику по всем таблицам
- Статус всех систем обучения
- Метрики интеллекта в реальном времени
- Эволюцию личности
- Активность обучения

**SARA будет показывать свою схему базы данных и все системы обучения в реальном времени!** 🧠✨
