
import { PlaidConnection } from "../models/response/plaid-connection";

export class PlaidConnectionHelper {
  static rehydrate(plaidConnection: PlaidConnection) {
    if (!plaidConnection) return;

    if (plaidConnection.createdDate) {
      plaidConnection.createdDate = new Date(plaidConnection.createdDate);
    }
    if (plaidConnection.lastSyncDate) {
      plaidConnection.lastSyncDate = new Date(plaidConnection.lastSyncDate);
    }
  }
}
