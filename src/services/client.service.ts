import { ClientDatasource, ClienteFidelizado } from "../datasource/api/client-datasource";
import { logger } from '../logger';

export async function getPending(): Promise<ClienteFidelizado[]> {
  const clients = await ClientDatasource.listPendingClients();
  return clients.length > 0 ? clients : [];
}
async function confirmSave(id: string): Promise<void> {
  const confirm = await ClientDatasource.confirmSave(id);
  logger.log(`Cliente ${id} confirmado correctamente ✅`);
}

export const ClientsService = {
  getPending,
  confirmSave,
};
