import path from 'path';
import type { Knex } from 'knex';
import 'dotenv/config';

// Conexão ao banco e pasta de migrations
const config: Knex.Config = {
  client: 'mysql2',
  connection: process.env.DB_CONNECTION,
  migrations: {
    directory: path.resolve(__dirname, 'src', 'database', 'migrations'),
  },
};

module.exports = config;
