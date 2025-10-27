// Real-time Database Schema Viewer for SARA
const axios = require('axios');
const { Pool } = require('pg');

const CONFIG = {
  baseUrl: 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://localhost:5432/sara_db',
  refreshInterval: 5000, // 5 seconds
  maxRetries: 3
};

class DatabaseSchemaViewer {
  constructor() {
    this.pool = new Pool({
      connectionString: CONFIG.databaseUrl,
      ssl: { rejectUnauthorized: false }
    });
    this.isRunning = false;
    this.retryCount = 0;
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

  async getDatabaseSchema() {
    try {
      console.log('\n🗄️ Схема базы данных SARA:');
      console.log('=' .repeat(60));

      // Получаем список всех таблиц
      const tablesResult = await this.pool.query(`
        SELECT table_name, table_type
        FROM information_schema.tables
        WHERE table_schema = 'public'
        ORDER BY table_name
      `);

      console.log(`\n📊 Всего таблиц: ${tablesResult.rows.length}`);
      
      for (const table of tablesResult.rows) {
        await this.showTableDetails(table.table_name);
      }

      // Показываем статистику по таблицам
      await this.showTableStatistics();

      // Показываем индексы
      await this.showIndexes();

      // Показываем последние данные
      await this.showRecentData();

    } catch (error) {
      console.error('❌ Ошибка получения схемы:', error.message);
    }
  }

  async showTableDetails(tableName) {
    try {
      // Получаем колонки таблицы
      const columnsResult = await this.pool.query(`
        SELECT 
          column_name,
          data_type,
          is_nullable,
          column_default,
          character_maximum_length
        FROM information_schema.columns
        WHERE table_name = $1
        ORDER BY ordinal_position
      `, [tableName]);

      console.log(`\n📋 Таблица: ${tableName}`);
      console.log('   Колонки:');
      
      for (const column of columnsResult.rows) {
        const nullable = column.is_nullable === 'YES' ? 'NULL' : 'NOT NULL';
        const length = column.character_maximum_length ? `(${column.character_maximum_length})` : '';
        const defaultVal = column.column_default ? ` DEFAULT ${column.column_default}` : '';
        
        console.log(`     - ${column.column_name}: ${column.data_type}${length} ${nullable}${defaultVal}`);
      }

      // Получаем количество записей
      const countResult = await this.pool.query(`SELECT COUNT(*) FROM ${tableName}`);
      console.log(`   📊 Записей: ${countResult.rows[0].count}`);

    } catch (error) {
      console.error(`❌ Ошибка получения деталей таблицы ${tableName}:`, error.message);
    }
  }

  async showTableStatistics() {
    try {
      console.log('\n📈 Статистика таблиц:');
      console.log('-' .repeat(40));

      const tables = [
        'users', 'bot_memory', 'knowledge_topics', 'knowledge_entries',
        'learning_progress', 'learning_tasks', 'intelligence_metrics',
        'personality_snapshots', 'learning_sources', 'conversation_analysis'
      ];

      for (const table of tables) {
        try {
          const result = await this.pool.query(`SELECT COUNT(*) FROM ${table}`);
          console.log(`   ${table}: ${result.rows[0].count} записей`);
        } catch (error) {
          console.log(`   ${table}: таблица не существует`);
        }
      }

    } catch (error) {
      console.error('❌ Ошибка получения статистики:', error.message);
    }
  }

  async showIndexes() {
    try {
      console.log('\n🔍 Индексы базы данных:');
      console.log('-' .repeat(40));

      const indexesResult = await this.pool.query(`
        SELECT 
          indexname,
          tablename,
          indexdef
        FROM pg_indexes
        WHERE schemaname = 'public'
        ORDER BY tablename, indexname
      `);

      for (const index of indexesResult.rows) {
        console.log(`   ${index.tablename}.${index.indexname}`);
      }

    } catch (error) {
      console.error('❌ Ошибка получения индексов:', error.message);
    }
  }

  async showRecentData() {
    try {
      console.log('\n🕒 Последние данные:');
      console.log('-' .repeat(40));

      // Последние пользователи
      try {
        const usersResult = await this.pool.query(`
          SELECT telegram_id, created_at, last_active
          FROM users
          ORDER BY created_at DESC
          LIMIT 3
        `);
        
        if (usersResult.rows.length > 0) {
          console.log('   👥 Последние пользователи:');
          usersResult.rows.forEach((user, index) => {
            console.log(`     ${index + 1}. ID: ${user.telegram_id}, Создан: ${new Date(user.created_at).toLocaleString()}`);
          });
        }
      } catch (error) {
        console.log('   👥 Пользователи: таблица не существует');
      }

      // Последние знания
      try {
        const knowledgeResult = await this.pool.query(`
          SELECT kt.topic_name, ke.title, ke.created_at
          FROM knowledge_entries ke
          JOIN knowledge_topics kt ON ke.topic_id = kt.id
          ORDER BY ke.created_at DESC
          LIMIT 3
        `);
        
        if (knowledgeResult.rows.length > 0) {
          console.log('   📚 Последние знания:');
          knowledgeResult.rows.forEach((knowledge, index) => {
            console.log(`     ${index + 1}. ${knowledge.topic_name}: ${knowledge.title.substring(0, 50)}...`);
          });
        }
      } catch (error) {
        console.log('   📚 Знания: таблица не существует');
      }

      // Последние метрики интеллекта
      try {
        const metricsResult = await this.pool.query(`
          SELECT overall_iq, knowledge_depth, response_quality, measured_at
          FROM intelligence_metrics
          ORDER BY measured_at DESC
          LIMIT 3
        `);
        
        if (metricsResult.rows.length > 0) {
          console.log('   🧠 Последние метрики интеллекта:');
          metricsResult.rows.forEach((metric, index) => {
            console.log(`     ${index + 1}. IQ: ${Math.round(metric.overall_iq * 100)}, Глубина: ${Math.round(metric.knowledge_depth * 100)}, Качество: ${Math.round(metric.response_quality * 100)}`);
          });
        }
      } catch (error) {
        console.log('   🧠 Метрики интеллекта: таблица не существует');
      }

    } catch (error) {
      console.error('❌ Ошибка получения последних данных:', error.message);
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

    } catch (error) {
      console.error('❌ Ошибка получения статуса систем:', error.message);
    }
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
          await this.getDatabaseSchema();
          
          // Показываем статус систем обучения
          await this.showLearningSystemStatus();
          
          this.retryCount = 0;
        } else {
          this.retryCount++;
          if (this.retryCount >= CONFIG.maxRetries) {
            console.log('❌ Максимальное количество попыток достигнуто. Остановка...');
            break;
          }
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

  async cleanup() {
    try {
      await this.pool.end();
      console.log('✅ Соединение с базой данных закрыто');
    } catch (error) {
      console.error('❌ Ошибка при закрытии соединения:', error);
    }
  }
}

// Обработка сигналов для корректного завершения
process.on('SIGINT', () => {
  console.log('\n🛑 Получен сигнал остановки...');
  process.exit(0);
});

// Основная функция
async function main() {
  const viewer = new DatabaseSchemaViewer();
  
  try {
    await viewer.startRealTimeViewer();
  } catch (error) {
    console.error('❌ Критическая ошибка:', error);
  } finally {
    await viewer.cleanup();
  }
}

// Запуск если файл выполняется напрямую
if (require.main === module) {
  main();
}

module.exports = DatabaseSchemaViewer;
