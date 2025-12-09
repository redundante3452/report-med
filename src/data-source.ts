import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Comuna } from './geo/entitys/comuna.entity';
import { Barrio } from './geo/entitys/barrio.entity';
import { Incident } from './incidents/entitys/incident.entity';

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing env var ${name} for TypeORM DataSource`);
  }
  return value;
}

const dbPort = Number.parseInt(process.env.DB_PORT ?? '5432', 10);
if (Number.isNaN(dbPort)) {
  throw new Error('DB_PORT must be a number');
}

const ssl =
  process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false;

const AppDataSource = new DataSource({
  type: 'postgres',
  host: requireEnv('DB_HOST'),
  port: dbPort,
  username: requireEnv('DB_USER'),
  password: requireEnv('DB_PASS'),
  database: requireEnv('DB_NAME'),
  entities: [Comuna, Barrio, Incident],
  migrations: ['dist/src/migrations/*.js'],
  ssl,
});

export default AppDataSource;

