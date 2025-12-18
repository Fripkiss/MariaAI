const { Pool } = require('pg');

async function testDatabaseConnection() {
  const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'mariaai',
    password: 'password',
    port: 5432,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });

  try {
    console.log('🔍 Тестируем подключение к базе данных...');

    // Тест подключения
    const client = await pool.connect();
    console.log('✅ Подключение установлено');

    // Тест простого запроса
    const result = await client.query('SELECT NOW() as current_time');
    console.log('✅ Запрос выполнен:', result.rows[0].current_time);

    // Тест вставки чата
    const chatId = `test-${Date.now()}`;
    const insertResult = await client.query(
      'INSERT INTO chats (id, title, "createdAt", "updatedAt") VALUES ($1, $2, NOW(), NOW()) RETURNING *',
      [chatId, 'Тестовый чат'],
    );
    console.log('✅ Чат создан:', insertResult.rows[0]);

    // Тест выборки
    const selectResult = await client.query(
      'SELECT * FROM chats WHERE id = $1',
      [chatId],
    );
    console.log('✅ Чат найден:', selectResult.rows[0]);

    // Очистка
    await client.query('DELETE FROM chats WHERE id = $1', [chatId]);
    console.log('✅ Тестовый чат удален');

    client.release();
    await pool.end();

    console.log('🎉 Все тесты прошли успешно!');
  } catch (error) {
    console.error('❌ Ошибка:', error.message);
  }
}

testDatabaseConnection();
