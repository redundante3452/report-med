import 'dotenv/config';
import { DataSource } from 'typeorm';

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing env var ${key}`);
  }
  return value;
}

const port = Number.parseInt(process.env.DB_PORT ?? '5432', 10);
if (Number.isNaN(port)) {
  throw new Error('DB_PORT must be a number');
}

const ssl =
  process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false;

const dataSource = new DataSource({
  type: 'postgres',
  host: requireEnv('DB_HOST'),
  port,
  username: requireEnv('DB_USER'),
  password: requireEnv('DB_PASS'),
  database: requireEnv('DB_NAME'),
  entities: ['dist/src/**/*.entity.js'],
  migrations: ['dist/src/migrations/*.js'],
  ssl,
});

export default dataSource;

