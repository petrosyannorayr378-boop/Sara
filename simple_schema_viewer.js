// Простой просмотр схемы базы данных SARA (без подключения к БД)
const axios = require('axios');

const CONFIG = {
  baseUrl: 'http://localhost:3000',
  refreshInterval: 5000 // 5 секунд
};

class SimpleSchemaViewer {
  constructor() {
    this.isRunning = false;
  }

  async checkServerStatus() {
    try {
      const response = await axios.get(`${CONFIG.baseUrl}/admin/stats`, { timeout: 5000 });
      console.log('✅ Сервер запущен');
      console.log(`   - Пользователи: ${response.data.totalUsers}`);
      console.log(`   - Память бота: ${response.data.botMemory}`);
      return true;
    } catch (error) {
      console.log('❌ Сервер не запущен или недоступен');
      console.log('   Запустите сервер командой: npm start');
      return false;
    }
  }

  async showLearningSystemStatus() {
    try {
      console.log('\n🚀 Статус систем обучения SARA:');
      console.log('=' .repeat(60));

      // Статус непрерывного обучения
      try {
        const learningStatsResponse = await axios.get(`${CONFIG.baseUrl}/admin/learning/stats`);
        const stats = learningStatsResponse.data;
        
        console.log('📚 Непрерывное обучение:');
        console.log(`   - Темы: ${stats.sqlStats?.total_topics || 0}`);
        console.log(`   - Записи: ${stats.sqlStats?.total_entries || 0}`);
        console.log(`   - Уверенность: ${Math.round((stats.sqlStats?.avg_confidence || 0) * 100)}%`);
        console.log(`   - Задачи: ${stats.sqlStats?.pending_tasks || 0}`);
        console.log(`   - Офлайн темы: ${stats.offlineTopics?.length || 0}`);
        console.log(`   - Активно: ${stats.isLearning ? 'Да' : 'Нет'}`);
      } catch (error) {
        console.log('📚 Непрерывное обучение: недоступно');
      }

      // Статус AI обучения
      try {
        const aiResponse = await axios.get(`${CONFIG.baseUrl}/admin/ai-learning/intelligence`);
        const ai = aiResponse.data.intelligence;
        
        console.log('\n🧠 AI обучение:');
        console.log(`   - Общий IQ: ${Math.round(ai.overallIQ * 100)}`);
        console.log(`   - Глубина знаний: ${Math.round(ai.knowledgeDepth * 100)}`);
        console.log(`   - Качество ответов: ${Math.round(ai.responseQuality * 100)}`);
        console.log(`   - Скорость обучения: ${Math.round(ai.learningSpeed * 100)}`);
        console.log(`   - Скорость адаптации: ${Math.round(ai.adaptationRate * 100)}`);
        console.log(`   - Креативность: ${Math.round(ai.creativityIndex * 100)}`);
        console.log(`   - Эмоциональный интеллект: ${Math.round(ai.emotionalIntelligence * 100)}`);
        console.log(`   - Скорость роста: ${ai.growthRate.toFixed(2)}%`);
        console.log(`   - Статус: ${ai.learningStatus}`);
      } catch (error) {
        console.log('🧠 AI обучение: недоступно');
      }

      // Статус обучения в реальном времени
      try {
        const realtimeResponse = await axios.get(`${CONFIG.baseUrl}/admin/realtime-learning/status`);
        const realtime = realtimeResponse.data.status;
        
        console.log('\n⚡ Обучение в реальном времени:');
        console.log(`   - Активно: ${realtime.isLearning ? 'Да' : 'Нет'}`);
        console.log(`   - Очередь: ${realtime.queueLength}`);
        console.log(`   - Следующий цикл: ${new Date(realtime.nextLearningCycle).toLocaleString()}`);
        
        if (realtime.sourcePerformance) {
          console.log('   📊 Производительность источников:');
          for (const [source, perf] of Object.entries(realtime.sourcePerformance)) {
            console.log(`     - ${source}: ${Math.round(perf.reliability * 100)}% надежность`);
          }
        }
      } catch (error) {
        console.log('⚡ Обучение в реальном времени: недоступно');
      }

      // Статус личности
      try {
        const personalityResponse = await axios.get(`${CONFIG.baseUrl}/admin/personality/current`);
        const personality = personalityResponse.data.personality;
        
        console.log('\n🎭 Личность:');
        console.log(`   - Общий балл: ${Math.round(personality.overall.overallScore * 100)}`);
        console.log(`   - Ядро личности: ${Math.round(personality.overall.corePersonality * 100)}`);
        console.log(`   - Личность SARA: ${Math.round(personality.overall.saraPersonality * 100)}`);
        console.log(`   - Скорость эволюции: ${personality.evolutionRate.toFixed(2)}%`);
        console.log(`   - Стабильность: ${personality.stability.toFixed(3)}`);
        console.log(`   - Рост: ${personality.growth.toFixed(2)}%`);
        console.log(`   - Адаптация: ${personality.adaptation.toFixed(2)}`);
      } catch (error) {
        console.log('🎭 Личность: недоступно');
      }

      // Полный статус
      try {
        const completeResponse = await axios.get(`${CONFIG.baseUrl}/admin/sara/complete-status`);
        const complete = completeResponse.data;
        
        console.log('\n🎯 Полный статус системы:');
        console.log(`   - Все системы активны: ${complete.systemHealth?.allSystemsActive ? 'Да' : 'Нет'}`);
        console.log(`   - Время работы: ${Math.round(complete.systemHealth?.uptime || 0)} секунд`);
        console.log(`   - Последнее обновление: ${complete.timestamp}`);
      } catch (error) {
        console.log('🎯 Полный статус: недоступно');
      }

    } catch (error) {
      console.error('❌ Ошибка получения статуса систем:', error.message);
    }
  }

  showDatabaseSchema() {
    console.log('\n🗄️ Схема базы данных SARA:');
    console.log('=' .repeat(50));
    
    console.log('\n📊 Основные таблицы:');
    console.log('   - users - Пользователи');
    console.log('   - bot_memory - Память бота');
    console.log('   - knowledge_topics - Темы знаний');
    console.log('   - knowledge_entries - Записи знаний');
    console.log('   - learning_progress - Прогресс обучения');
    console.log('   - learning_tasks - Задачи обучения');
    console.log('   - intelligence_metrics - Метрики интеллекта');
    console.log('   - personality_snapshots - Снимки личности');
    console.log('   - learning_sources - Источники обучения');
    console.log('   - conversation_analysis - Анализ разговоров');
    console.log('   - knowledge_synthesis - Синтез знаний');
    console.log('   - learning_sessions - Сессии обучения');
    console.log('   - personality_evolution_events - События эволюции личности');

    console.log('\n🔍 Индексы:');
    console.log('   - Полнотекстовый поиск по содержимому');
    console.log('   - Индексы по датам и идентификаторам');
    console.log('   - Индексы по метрикам интеллекта');
    console.log('   - Индексы по производительности источников');

    console.log('\n📈 Ключевые поля:');
    console.log('   - intelligence_score - Балл интеллекта');
    console.log('   - confidence_score - Уровень уверенности');
    console.log('   - evolution_rate - Скорость эволюции');
    console.log('   - growth_rate - Скорость роста');
    console.log('   - reliability_score - Надежность источника');
  }

  async startRealTimeViewer() {
    console.log('🚀 Запуск просмотра схемы базы данных в реальном времени...');
    console.log('Нажмите Ctrl+C для остановки\n');

    this.isRunning = true;

    while (this.isRunning) {
      try {
        // Очищаем экран
        console.clear();
        
        // Показываем время
        console.log(`🕒 ${new Date().toLocaleString()}`);
        
        // Проверяем статус сервера
        const serverRunning = await this.checkServerStatus();
        
        if (serverRunning) {
          // Показываем схему базы данных
          this.showDatabaseSchema();
          
          // Показываем статус систем обучения
          await this.showLearningSystemStatus();
        }

        // Ждем перед следующим обновлением
        await new Promise(resolve => setTimeout(resolve, CONFIG.refreshInterval));

      } catch (error) {
        console.error('❌ Ошибка в цикле просмотра:', error.message);
        await new Promise(resolve => setTimeout(resolve, CONFIG.refreshInterval));
      }
    }
  }

  stop() {
    this.isRunning = false;
    console.log('\n🛑 Просмотр остановлен');
  }
}

// Обработка сигналов для корректного завершения
process.on('SIGINT', () => {
  console.log('\n🛑 Получен сигнал остановки...');
  process.exit(0);
});

// Основная функция
async function main() {
  const viewer = new SimpleSchemaViewer();
  
  try {
    await viewer.startRealTimeViewer();
  } catch (error) {
    console.error('❌ Критическая ошибка:', error);
  }
}

// Запуск если файл выполняется напрямую
if (require.main === module) {
  main();
}

module.exports = SimpleSchemaViewer;
