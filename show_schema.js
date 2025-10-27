// Простой скрипт для просмотра схемы базы данных SARA
const { Pool } = require('pg');

const CONFIG = {
  databaseUrl: process.env.DATABASE_URL || 'postgresql://localhost:5432/sara_db'
};

async function showDatabaseSchema() {
  const pool = new Pool({
    connectionString: CONFIG.databaseUrl,
    ssl: { rejectUnauthorized: false }
  });

  try {
    console.log('🗄️ Схема базы данных SARA');
    console.log('=' .repeat(50));

    // Получаем список всех таблиц
    const tablesResult = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    console.log(`\n📊 Всего таблиц: ${tablesResult.rows.length}`);
    
    for (const table of tablesResult.rows) {
      await showTableInfo(pool, table.table_name);
    }

    // Показываем статистику
    await showStatistics(pool);

  } catch (error) {
    console.error('❌ Ошибка:', error.message);
  } finally {
    await pool.end();
  }
}

async function showTableInfo(pool, tableName) {
  try {
    // Получаем колонки
    const columnsResult = await pool.query(`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = $1
      ORDER BY ordinal_position
    `, [tableName]);

    // Получаем количество записей
    const countResult = await pool.query(`SELECT COUNT(*) FROM ${tableName}`);

    console.log(`\n📋 ${tableName} (${countResult.rows[0].count} записей)`);
    
    columnsResult.rows.forEach(col => {
      const nullable = col.is_nullable === 'YES' ? 'NULL' : 'NOT NULL';
      console.log(`   - ${col.column_name}: ${col.data_type} ${nullable}`);
    });

  } catch (error) {
    console.log(`\n📋 ${tableName}: ошибка - ${error.message}`);
  }
}

async function showStatistics(pool) {
  try {
    console.log('\n📈 Статистика по таблицам:');
    console.log('-' .repeat(30));

    const tables = [
      'users', 'bot_memory', 'knowledge_topics', 'knowledge_entries',
      'learning_progress', 'learning_tasks', 'intelligence_metrics',
      'personality_snapshots', 'learning_sources'
    ];

    for (const table of tables) {
      try {
        const result = await pool.query(`SELECT COUNT(*) FROM ${table}`);
        console.log(`   ${table}: ${result.rows[0].count} записей`);
      } catch (error) {
        console.log(`   ${table}: не существует`);
      }
    }

  } catch (error) {
    console.error('❌ Ошибка статистики:', error.message);
  }
}

// Запуск
showDatabaseSchema();
