import { CronJob } from 'cron';
import { logger } from './logger';
import { config } from './config/env';
import { sync } from './services/sync.service';

(async () => {
    const runSync = async () => {
        try {
            logger.log('⏳ Iniciando sincronización', 'Sync');
            await sync();
            logger.log('✅ Sincronización completada', 'Sync');
        } catch (err: any) {
            logger.error(`❌ Error general: ${err.message}`, err.stack, 'Sync');
        }
    };
    if (config.NODE_ENV === 'development') {
        logger.warn('Modo development');
        await runSync();
        process.exit(0);
    }
    if (config.NODE_ENV !== 'development') {
        logger.log(`Intervalo de sincronización: ${config.SYNC_INTERVAL_CRON}`);
        let isRunning = false;
        new CronJob(
            config.SYNC_INTERVAL_CRON,
            async () => {
                if (isRunning) {
                    logger.warn('Sync anterior aún en curso, salto ciclo', 'Cron');
                    return;
                }
                isRunning = true;
                await runSync();
                isRunning = false;
            },
            null,
            true,
            'America/Lima',
        );

        logger.log(
            `Job programado (${config.SYNC_INTERVAL_CRON}) - zona America/Lima`,
            'Bootstrap',
        );
    }
})();
