
import { PlaidAccount } from "../models/response/plaid-account";

export class PlaidAccountHelper {
  static rehydrate(plaidAccount: PlaidAccount) {
    if (!plaidAccount) return;

    if (plaidAccount.lastUpdated) {
      plaidAccount.lastUpdated = new Date(plaidAccount.lastUpdated);
    }
  }
}
