
import { inject, Injectable } from "@angular/core";
import { CreatePlaidConnectionRequest } from "../models/request/create-plaid-connection-request";
import { SearchPlaidConnectionsRequest } from "../models/request/search-plaid-connections-request";
import { UpdatePlaidConnectionRequest } from "../models/request/update-plaid-connection-request";
import { DataService } from "./data.service";

@Injectable({
  providedIn: "root",
})
export class PlaidConnectionService {
  #dataService = inject(DataService);

    getPlaidConnection(id: number) {
        return this.#dataService.getPlaidConnection(id);
    }

    searchPlaidConnections(request: SearchPlaidConnectionsRequest) {
        return this.#dataService.searchPlaidConnections(request);
    }

    createPlaidConnection(request: CreatePlaidConnectionRequest) {
        return this.#dataService.createPlaidConnection(request);
    }

    updatePlaidConnection(id: number, request: UpdatePlaidConnectionRequest) {
        return this.#dataService.updatePlaidConnection(id, request);
    }

    deletePlaidConnection(id: number) {
        return this.#dataService.deletePlaidConnection(id);
    }
}
