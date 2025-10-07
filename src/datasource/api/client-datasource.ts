import { PendingReservation } from "../../interfaces/api/api-reservas-response.interface";
import { request } from "../../utils/http/http-client";

export interface ClienteFidelizado {
  id: string;
  documentNumber: string;
  firstName: string;
  lastName: string;
  accumulationType: string;
  discountRegular: string;
  discountPremium: string;
  discountDiesel: string;
  discountGlp: string;
  syncStatus: number;
  lastSyncAt: string | null;
  createdAt: string;
  updatedAt: string;
}



const listPendingClients = async (): Promise<ClienteFidelizado[]> =>
  await request<ClienteFidelizado[]>({
    method: 'GET',
    url: '/register/sync/pending',
  });
const confirmSave = async (
  id: string,
): Promise<void> =>
  await request<void>({
    method: 'PUT',
    url: `/register/sync/${id}`,
  });

const confirmBatchSave = async (ids: string[]): Promise<void> =>
  await request<void>({
    method: 'PUT',
    url: '/register/sync/batch',
    data: { ids },
  });


export const ClientDatasource = {
  listPendingClients,
  confirmSave,
  confirmBatchSave
};
