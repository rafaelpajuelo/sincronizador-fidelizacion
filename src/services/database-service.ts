import sql from 'mssql';
import { logger } from '../logger';
import { config } from '../config/env';

async function insertClienteFidelizado(conn: sql.ConnectionPool, p: any): Promise<void> {
    try {
        const request = new sql.Request(conn);
        await request
            .input('id', sql.UniqueIdentifier, p.id)
            .input('documentNumber', sql.VarChar(20), p.documentNumber)
            .input('firstName', sql.NVarChar(100), p.firstName)
            .input('lastName', sql.NVarChar(100), p.lastName)
            .input('accumulationType', sql.Char(2), p.accumulationType)
            .input('discountRegular', sql.Decimal(10, 2), parseFloat(p.discountRegular))
            .input('discountPremium', sql.Decimal(10, 2), parseFloat(p.discountPremium))
            .input('discountDiesel', sql.Decimal(10, 2), parseFloat(p.discountDiesel))
            .input('discountGlp', sql.Decimal(10, 2), parseFloat(p.discountGlp))
            .input('syncStatus', sql.Int, p.syncStatus)
            .input('lastSyncAt', sql.DateTime2, p.lastSyncAt ? new Date(p.lastSyncAt) : null)
            .input('createdAt', sql.DateTime2, new Date(p.createdAt))
            .input('updatedAt', sql.DateTime2, new Date(p.updatedAt))
            .execute(`${config.SP_SAVE_CLIENT}`);

        logger.log(`Cliente ${p.documentNumber} insertado correctamente ✅`);
    } catch (err: any) {
        logger.error(`Error al insertar ${p.documentNumber}: ${err.message}`);
        throw err;
    }
}

export {

    insertClienteFidelizado
}