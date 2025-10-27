# 🚀 Deploy SARA Bot на Server

## Вариант 1: Render.com (Рекомендуется)

### Шаги:

1. **Создайте аккаунт на Render.com** (https://render.com)

2. **Подключите GitHub репозиторий:**
   - На Render.com нажмите "New" → "Web Service"
   - Подключите ваш GitHub репозиторий

3. **Настройте переменные окружения:**
   ```
   TELEGRAM_BOT_TOKEN=ваш_токен
   TELEGRAM_BOT_USERNAME=yerevanchatbot
   GEMINI_API_KEY=ваш_gemini_key
   HUGGINGFACE_API_TOKEN=ваш_huggingface_token
   ADMIN_TELEGRAM_ID=ваш_telegram_id
   ENCRYPTION_KEY=armenia_dating_bot_2025_encryption_key_32
   NODE_ENV=production
   ```

4. **Database (опционально):**
   - DATABASE_URL не нужен - приложение работает с JSON файлами
   - Если хотите PostgreSQL - создайте Database на Render

5. **Build Settings:**
   - Build Command: `pnpm install`
   - Start Command: `pnpm start`
   - Environment: `Node`

6. **Deploy!**

---

## Вариант 2: Heroku

1. Установите Heroku CLI:
   ```bash
   # Windows
   winget install Heroku.HerokuCLI
   ```

2. Войдите в Heroku:
   ```bash
   heroku login
   ```

3. Создайте приложение:
   ```bash
   heroku create sara-bot-armenia
   ```

4. Установите переменные окружения:
   ```bash
   heroku config:set TELEGRAM_BOT_TOKEN=ваш_токен
   heroku config:set GEMINI_API_KEY=ваш_key
   heroku config:set NODE_ENV=production
   ```

5. Деплой:
   ```bash
   git push heroku main
   ```

---

## Вариант 3: VPS (Ubuntu/Debian)

1. Подключитесь к VPS:
   ```bash
   ssh user@your-server-ip
   ```

2. Установите Node.js и pnpm:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   npm install -g pnpm
   ```

3. Клонируйте репозиторий:
   ```bash
   git clone <ваш-репозиторий>
   cd Sara
   pnpm install
   ```

4. Установите pm2 для управления процессом:
   ```bash
   npm install -g pm2
   ```

5. Скопируйте env.production в .env и отредактируйте:
   ```bash
   cp env.production .env
   nano .env
   ```

6. Запустите бота:
   ```bash
   pm2 start src/index.js --name sara-bot
   pm2 save
   pm2 startup
   ```

7. Бот будет работать 24/7! Проверить статус:
   ```bash
   pm2 status
   pm2 logs sara-bot
   ```

---

## Вариант 4: Railway

1. Создайте аккаунт на Railway.app
2. Подключите GitHub
3. Выберите репозиторий
4. Установите переменные окружения
5. Railway автоматически задеплоит!

---

## Проверка работы бота

После деплоя проверьте:
1. Логи в консоли облачного сервиса
2. Отправьте сообщение боту в Telegram
3. Проверьте webhook (если используется)

---

## Важные заметки

⚠️ **Без DATABASE_URL:**
- Бот работает с JSON файлами (data/sara_memory.json)
- Все данные сохраняются локально
- PostgreSQL не требуется!

✅ **Работает на бесплатном тарифе:**
- Render: Free tier
- Railway: $5 free credit/месяц
- Heroku: Нужен платный план

🔧 **Требуется только:**
- Node.js 18+
- pnpm 8+
- Telegram Bot Token
- Gemini API Key

