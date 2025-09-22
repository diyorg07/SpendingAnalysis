
import { inject, Injectable } from "@angular/core";
import { CreatePlaidAccountRequest } from "../models/request/create-plaid-account-request";
import { SearchPlaidAccountsRequest } from "../models/request/search-plaid-accounts-request";
import { UpdatePlaidAccountRequest } from "../models/request/update-plaid-account-request";
import { DataService } from "./data.service";

@Injectable({
  providedIn: "root",
})
export class PlaidAccountService {
  #dataService = inject(DataService);

    getPlaidAccount(id: number) {
        return this.#dataService.getPlaidAccount(id);
    }

    searchPlaidAccounts(request: SearchPlaidAccountsRequest) {
        return this.#dataService.searchPlaidAccounts(request);
    }

    createPlaidAccount(request: CreatePlaidAccountRequest) {
        return this.#dataService.createPlaidAccount(request);
    }

    updatePlaidAccount(id: number, request: UpdatePlaidAccountRequest) {
        return this.#dataService.updatePlaidAccount(id, request);
    }

    deletePlaidAccount(id: number) {
        return this.#dataService.deletePlaidAccount(id);
    }
}
