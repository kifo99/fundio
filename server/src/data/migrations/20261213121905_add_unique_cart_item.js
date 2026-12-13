export async function up(knex) {
  await knex.schema.alterTable('cartItems', (table) => {
    table.unique(['cartId', 'productId']);
  });
}

export async function down(knex) {
  await knex.schema.alterTable('cartItems', (table) => {
    table.dropUnique(['cartId', 'productId']);
  });
}
