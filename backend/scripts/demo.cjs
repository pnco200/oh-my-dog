const { randomBytes, randomUUID } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { Client } = require('pg');
const { hashSync } = require('bcryptjs');
const { parse } = require('dotenv');

const config = parse(readFileSync(join(__dirname, '../src/common/envs/development.env')));
if (config.DATABASE_HOST !== '127.0.0.1' || config.DATABASE_NAME !== 'ohmydog_demo' ||
    config.DATABASE_SCHEMA !== 'public' || config.DATABASE_SYNC !== 'false') {
  throw new Error('Use the local ohmydog_demo database with the public schema and sync disabled.');
}

const db = new Client({
  host: config.DATABASE_HOST,
  port: Number(config.DATABASE_PORT),
  database: config.DATABASE_NAME,
  user: config.DATABASE_USER,
  password: config.DATABASE_PASSWORD,
});

async function seed() {
  await db.connect();
  const logins = [];
  try {
    await db.query('BEGIN');
    await db.query('SET LOCAL search_path TO public');
    await db.query('LOCK TABLE "user", role, dogs, motive, appointment IN SHARE ROW EXCLUSIVE MODE NOWAIT');
    const occupied = await db.query(
      'SELECT 1 FROM "user" UNION ALL SELECT 1 FROM role UNION ALL SELECT 1 FROM dogs ' +
      'UNION ALL SELECT 1 FROM motive UNION ALL SELECT 1 FROM appointment LIMIT 1'
    );
    if (occupied.rowCount) throw new Error('Demo tables already contain data. No rows changed.');

    const owner = randomUUID();
    for (const [id, role, name, email] of [
      [owner, 'User', 'Alex', 'owner@example.com'],
      [randomUUID(), 'Admin', 'Clínica', 'clinic@example.com'],
    ]) {
      const roleId = randomUUID();
      const password = randomBytes(12).toString('hex');
      await db.query('INSERT INTO role (id, name, createdat) VALUES ($1, $2, now())', [roleId, role]);
      await db.query(
        'INSERT INTO "user" (id, name, email, password, isactive, emailconfirmed, createdat) ' +
        'VALUES ($1, $2, $3, $4, true, true, now())', [id, name, email, hashSync(password, 10)]
      );
      await db.query(
        'INSERT INTO roleassignment (id, "userId", "roleId", createdat) VALUES ($1, $2, $3, now())',
        [randomUUID(), id, roleId]
      );
      logins.push([email, password]);
    }

    // The booking service reserves reason IDs 1–3 for neutering and vaccinations.
    await db.query('INSERT INTO motive (id, name, price) VALUES (4, $1, $2)', ['Consulta general', 1500]);
    await db.query('INSERT INTO dogs ("ownerId", name, race, "birthDate") VALUES ($1, $2, $3, $4)',
      [owner, 'Luna', 'Mestiza', '2021-04-12']);
    await db.query('COMMIT');
    console.log('Local demo accounts. Save these generated passwords privately.');
    for (const [email, password] of logins) console.log(email, password);
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  } finally {
    await db.end();
  }
}

seed().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
