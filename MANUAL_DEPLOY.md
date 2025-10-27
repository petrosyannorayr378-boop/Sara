# 🚀 Manual Deploy SARA Bot на GitHub + Render.com

## ❗ Проблема с правами

Ваш Git настроен под аккаунт `ammamxitaryan-maker`, но репозиторий `petrosyannorayr378-boop/Sara` требует другой аккаунт.

## ✅ Решение 1: Использовать правильный GitHub аккаунт

1. **Выйдите из GitHub в Git:**
   ```bash
   git config --global --unset user.name
   git config --global --unset user.email
   ```

2. **Войдите под правильным аккаунтом:**
   ```bash
   git config --global user.name "petrosyannorayr378-boop"
   git config --global user.email "ваш-email@example.com"
   ```

3. **Push снова:**
   ```bash
   git push -u origin main --force
   ```

## ✅ Решение 2: Использовать GitHub Desktop

1. Скачайте GitHub Desktop
2. Войдите под аккаунтом `petrosyannorayr378-boop`
3. Откройте репозиторий `C:\Users\n3m3616\Desktop\aa\Sara`
4. Нажмите "Publish repository"

## ✅ Решение 3: Загрузить через веб-интерфейс

1. Идите на https://github.com/petrosyannorayr378-boop/Sara
2. Нажмите "uploading an existing file"
3. Загрузите все файлы из папки `C:\Users\n3m3616\Desktop\aa\Sara`

## После загрузки на GitHub - Deploy на Render:

1. Идите на https://render.com
2. New → Web Service
3. Подключите `petrosyannorayr378-boop/Sara`
4. Установите Environment Variables:
   ```
   TELEGRAM_BOT_TOKEN=ваш_токен
   GEMINI_API_KEY=ваш_ключ
   NODE_ENV=production
   ```
5. Build Command: `pnpm install`
6. Start Command: `pnpm start`
7. Create Web Service

## ✅ Готово!

Бот будет работать 24/7 на Render.com!

