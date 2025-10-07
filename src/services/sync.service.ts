import { createDatabaseConnection } from '../config/db';
import { ClientsService } from './client.service';
import { logger } from '../logger';
import { insertClienteFidelizado } from './database-service';


export async function sync() {
    const conn = await createDatabaseConnection();
    try {
        const pendings = await ClientsService.getPending();

        for (const p of pendings) {
            try {
                await insertClienteFidelizado(conn, p);
                await ClientsService.confirmSave(p.id);
            } catch (err: any) {
                logger.error(`Error al insertar ${p.documentNumber}: ${err.message}`);
            }
        }
    } catch (prepErr: any) {
        logger.error(`Error general: ${prepErr.message}`);
    } finally {
        await conn.close();
    }
}
