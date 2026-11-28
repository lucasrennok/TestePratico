import type { Knex } from 'knex';

// Cria a tabela de comentários
export async function up(knex: Knex) {
  return knex.schema.createTable('comentario', (table) => {
    table.increments();
    table.text('texto', 'longtext');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

// Desfaz a migration
export async function down(knex: Knex) {
  return knex.schema.dropTable('comentario');
}
