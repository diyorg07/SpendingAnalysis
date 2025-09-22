
import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { API_URL_ROOT, PagedResponseDto } from "@core";
import { tap } from "rxjs";
import {PlaidAccountHelper } from "../helpers/plaid-account.helper";
import { CreatePlaidAccountRequest } from "../models/request/create-plaid-account-request";
import { SearchPlaidAccountsRequest } from "../models/request/search-plaid-accounts-request";
import { UpdatePlaidAccountRequest } from "../models/request/update-plaid-account-request";
import { PlaidAccount } from "../models/response/plaid-account";

@Injectable({
  providedIn: "root",
})
export class DataService {
  #http = inject(HttpClient);
  #apiUrlRoot = `${inject(API_URL_ROOT)}PlaidAccounts/`;

  getPlaidAccount(id: number) {
    return this.#http.get<PlaidAccount>(`${this.#apiUrlRoot}${id}`).pipe(
      tap(plaidAccount => PlaidAccountHelper.rehydrate(plaidAccount))
      );
  }

  searchPlaidAccounts(request: SearchPlaidAccountsRequest) {
    return this.#http.post<PagedResponseDto<PlaidAccount>>(`${this.#apiUrlRoot}search`, request).pipe(
      tap(results => results.data.forEach(PlaidAccountHelper.rehydrate))
    );
  }

  createPlaidAccount(request: CreatePlaidAccountRequest) {
    return this.#http.post<PlaidAccount>(`${this.#apiUrlRoot}`, request);
  }

  updatePlaidAccount(id: number, request: UpdatePlaidAccountRequest) {
    return this.#http.put<PlaidAccount>(`${this.#apiUrlRoot}${id}`, request);
  }

  deletePlaidAccount(id: number) {
    return this.#http.delete<boolean>(`${this.#apiUrlRoot}${id}`);
  }
}
