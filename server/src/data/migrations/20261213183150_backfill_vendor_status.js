export async function up(knex) {
  await knex.raw(`UPDATE "user" SET "vendorStatus" = 'unverified' WHERE "vendorStatus" IS NULL`);
}

export async function down() {}
