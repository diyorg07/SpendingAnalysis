
import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { API_URL_ROOT, PagedResponseDto } from "@core";
import { tap } from "rxjs";
import {PlaidConnectionHelper } from "../helpers/plaid-connection.helper";
import { CreatePlaidConnectionRequest } from "../models/request/create-plaid-connection-request";
import { SearchPlaidConnectionsRequest } from "../models/request/search-plaid-connections-request";
import { UpdatePlaidConnectionRequest } from "../models/request/update-plaid-connection-request";
import { PlaidConnection } from "../models/response/plaid-connection";

@Injectable({
  providedIn: "root",
})
export class DataService {
  #http = inject(HttpClient);
  #apiUrlRoot = `${inject(API_URL_ROOT)}PlaidConnections/`;

  getPlaidConnection(id: number) {
    return this.#http.get<PlaidConnection>(`${this.#apiUrlRoot}${id}`).pipe(
      tap(plaidConnection => PlaidConnectionHelper.rehydrate(plaidConnection))
      );
  }

  searchPlaidConnections(request: SearchPlaidConnectionsRequest) {
    return this.#http.post<PagedResponseDto<PlaidConnection>>(`${this.#apiUrlRoot}search`, request).pipe(
      tap(results => results.data.forEach(PlaidConnectionHelper.rehydrate))
    );
  }

  createPlaidConnection(request: CreatePlaidConnectionRequest) {
    return this.#http.post<PlaidConnection>(`${this.#apiUrlRoot}`, request);
  }

  updatePlaidConnection(id: number, request: UpdatePlaidConnectionRequest) {
    return this.#http.put<PlaidConnection>(`${this.#apiUrlRoot}${id}`, request);
  }

  deletePlaidConnection(id: number) {
    return this.#http.delete<boolean>(`${this.#apiUrlRoot}${id}`);
  }
}
