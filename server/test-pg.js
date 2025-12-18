const { Client } = require('pg');

async function testPgConnection() {
  const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'mariaai',
    password: 'password',
    port: 5432,
  });

  try {
    await client.connect();
    console.log('✅ Successfully connected with pg client');

    const result = await client.query('SELECT 1 as test');
    console.log('✅ Test query result:', result.rows);

    await client.end();
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testPgConnection();
