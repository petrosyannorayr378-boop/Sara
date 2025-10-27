@echo off
echo 🚀 SARA Learning System - Команды для просмотра схемы
echo.

echo 📋 Пошаговая инструкция:
echo.

echo 1. Установите переменную окружения DATABASE_URL:
echo    set DATABASE_URL=postgresql://username:password@localhost:5432/sara_db
echo.

echo 2. Запустите сервер:
echo    npm start
echo.

echo 3. В новом окне терминала просмотрите схему:
echo    node show_schema.js
echo.

echo 4. Или используйте полный просмотр в реальном времени:
echo    node view_database_schema.js
echo.

echo 🗄️ Доступные команды для просмотра схемы:
echo.
echo   node show_schema.js                    - Простой просмотр схемы
echo   node view_database_schema.js          - Просмотр в реальном времени
echo   node test_advanced_sara_learning.js    - Полный тест системы
echo   node demo_sara_learning.js            - Демо обучения
echo.

echo 🌐 API endpoints для мониторинга:
echo.
echo   http://localhost:3000/admin/stats
echo   http://localhost:3000/admin/learning/stats
echo   http://localhost:3000/admin/ai-learning/intelligence
echo   http://localhost:3000/admin/realtime-learning/status
echo   http://localhost:3000/admin/personality/current
echo   http://localhost:3000/admin/sara/complete-status
echo.

echo 📊 Для просмотра схемы базы данных в реальном времени:
echo   node view_database_schema.js
echo.

echo ⚠️  Убедитесь, что PostgreSQL запущен и DATABASE_URL настроен!
echo.

pause
