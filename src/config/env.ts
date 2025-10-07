import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

const env = process.env.NODE_ENV || 'development';
const envFile = `.env.${env.trim()}`;
const envPath = path.resolve(__dirname, '../../', envFile);
console.log(`Cargando configuración desde ${envPath}`);
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  console.warn(`⚠️  No se encontró el archivo de configuración ${envFile}, se usarán las variables de entorno del sistema.`);
  dotenv.config();
}
const NODE_ENV = env.trim();
const DB_HOST = process.env.DB_HOST!;
const DB_PORT = Number(process.env.DB_PORT!);
const DB_USER = process.env.DB_USER!;
const DB_PASSWORD = process.env.DB_PASSWORD!;
const DB_NAME = process.env.DB_NAME!;
const DB_INSTANCE = process.env.DB_INSTANCE!;
const SYNC_INTERVAL_CRON = process.env.SYNC_INTERVAL_CRON ?? '?';
const EXTERNAL_API_URL = process.env.EXTERNAL_API_URL!;
const SP_SAVE_CLIENT = process.env.SP_SAVE_CLIENT!;

export const config = {
  NODE_ENV,
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
  SYNC_INTERVAL_CRON,
  EXTERNAL_API_URL,
  DB_INSTANCE,
  SP_SAVE_CLIENT
}


