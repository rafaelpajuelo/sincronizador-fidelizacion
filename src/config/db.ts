import sql from 'mssql';
import { config } from './env';
import { logger } from '../logger';

const server =
    config.DB_INSTANCE
        ? `${config.DB_HOST}\\${config.DB_INSTANCE}`
        : config.DB_HOST;

const COMMON_OPTIONS: sql.config = {
    user: config.DB_USER,
    password: config.DB_PASSWORD,
    server,
    port: Number(config.DB_PORT),

    database: config.DB_NAME,
    options: { trustServerCertificate: true, encrypt: false },

};

export async function createDatabaseConnection() {
    try {
        const pool = await sql.connect(COMMON_OPTIONS);
        logger.log(`Conexión a la base de datos ${config.DB_NAME} establecida correctamente`);
        return pool;
    } catch (error: any) {
        logger.error('Error al conectar a SQL Server:', error);
        throw error;
    }
}
