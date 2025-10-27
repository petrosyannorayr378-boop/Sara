@echo off
echo 🚀 Запуск SARA Learning System...
echo.

echo 📋 Команды для просмотра схемы базы данных:
echo.
echo 1. Запустить сервер:
echo    npm start
echo.
echo 2. В новом окне терминала запустить просмотр схемы:
echo    node view_database_schema.js
echo.
echo 3. Или использовать API напрямую:
echo    curl http://localhost:3000/admin/sara/complete-status
echo.

echo 🗄️ Доступные API endpoints:
echo.
echo   GET  /admin/stats                    - Общая статистика
echo   GET  /admin/learning/stats           - Статистика обучения
echo   GET  /admin/ai-learning/intelligence - Метрики интеллекта
echo   GET  /admin/realtime-learning/status - Статус реального времени
echo   GET  /admin/personality/current      - Текущая личность
echo   GET  /admin/sara/complete-status     - Полный статус всех систем
echo.

echo 🧪 Тестовые команды:
echo.
echo   node test_advanced_sara_learning.js  - Полный тест системы
echo   node demo_sara_learning.js          - Демо обучения
echo   node test_sara_learning.js          - Базовый тест
echo.

echo 📊 Для просмотра схемы базы данных в реальном времени:
echo   node view_database_schema.js
echo.

pause
