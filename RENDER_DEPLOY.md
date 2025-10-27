# 🚀 Deploy SARA Bot на Render.com - Пошаговая инструкция

## Шаг 1: Подготовка кода

1. Убедитесь, что все изменения сохранены в Git:
   ```bash
   git add .
   git commit -m "Fixed bot, no questions"
   git push origin main
   ```

## Шаг 2: Создание аккаунта на Render

1. Перейдите на https://render.com
2. Нажмите "Get Started for Free"
3. Войдите через GitHub (проще всего)

## Шаг 3: Создание Web Service

1. Нажмите **"New +"** → **"Web Service"**
2. Подключите ваш GitHub репозиторий
3. Выберите репозиторий `Sara`

## Шаг 4: Настройка сервиса

### Basic Settings:
- **Name:** `sara-bot-armenia` (любое имя)
- **Region:** Singapore (ближайший к России)
- **Branch:** `main`
- **Root Directory:** `./`
- **Runtime:** `Node`
- **Build Command:** `pnpm install`
- **Start Command:** `pnpm start`

### Advanced Settings:
- **Auto-Deploy:** `Yes`
- **Health Check Path:** `/`
- **Instance Type:** `Free`

## Шаг 5: Environment Variables

Нажмите "Environment" и добавьте:

```
TELEGRAM_BOT_TOKEN=8247148354:AAHQqdfZNBq7QA6VSyjB1NKX9HDwruoh9Gg
TELEGRAM_BOT_USERNAME=yerevanchatbot
GEMINI_API_KEY=AIzaSyCbbLsGIZFBYsqs_l2JQsGq1neMOq-N9MAc
HUGGINGFACE_API_TOKEN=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
ADMIN_TELEGRAM_ID=7231332868
ENCRYPTION_KEY=armenia_dating_bot_2025_encryption_key_32
NODE_ENV=production
PORT=3000
```

**ВАЖНО:** DATABASE_URL НЕ НУЖЕН! - приложение работает без базы данных

## Шаг 6: Deploy!

1. Нажмите **"Create Web Service"**
2. Render начнет собирать и деплоить бота
3. Подождите 3-5 минут
4. В логах увидите: "🤖 SARA Bot готов к работе!"

## Шаг 7: Проверка

1. Откройте логи в Render dashboard
2. Найдите: `🚀 Сервер запущен на порту 3000`
3. Отправьте сообщение боту в Telegram
4. Бот должен ответить!

## 🎯 Готово!

Бот работает 24/7 на Render!

---

## Troubleshooting

### Если бот не запускается:

1. **Проверьте логи** - нажмите "Logs" в Render
2. **Проверьте переменные окружения** - все ли установлены
3. **Проверьте build** - должна быть зеленая галочка

### Если есть ошибки:

- Убедитесь, что `TELEGRAM_BOT_TOKEN` правильный
- Проверьте, что `GEMINI_API_KEY` валидный
- Убедитесь, что код залит в GitHub

---

## Рестарт бота

Если нужно перезапустить:
1. Зайдите в Render dashboard
2. Нажмите "Manual Deploy" → "Deploy latest commit"

---

## Мониторинг

- **Logs:** Real-time логи в Render
- **Metrics:** CPU, Memory usage
- **Uptime:** Бот работает 24/7

---

## Free Tier Limits

- ✅ Бесплатно навсегда
- ✅ Автоматический рестарт после 15 минут бездействия
- ✅ 750 часов/месяц бесплатно
- ✅ HTTPS включен

**Проблем нет!** Бот будет работать даже после 15 минут неактивности благодаря Telegram polling!

