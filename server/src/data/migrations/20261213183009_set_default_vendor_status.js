export async function up(knex) {
  await knex.raw(`ALTER TABLE "user" ALTER COLUMN "vendorStatus" SET DEFAULT 'unverified'`);
}

export async function down(knex) {
  await knex.raw(`ALTER TABLE "user" ALTER COLUMN "vendorStatus" DROP DEFAULT`);
}
