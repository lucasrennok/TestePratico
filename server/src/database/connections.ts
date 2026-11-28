import knex from 'knex';
import 'dotenv/config';

// Configuração para conectar ao banco
const db = knex({
  client: 'mysql2',
  connection: process.env.DB_CONNECTION,
});

export default db;
