
import { CommonModule } from "@angular/common";
import { Component, effect, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ApiResponseComponent } from "@core";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { Observable } from "rxjs";
import { PlaidConnection } from "src/app/plaid-connections/models/response/plaid-connection";
import { PlaidConnectionService } from "src/app/plaid-connections/services/plaid-connection.service";

@Component({
  standalone: true,
  templateUrl: "./get.component.html",
  imports: [CommonModule, CardModule, RouterLink, ApiResponseComponent, ButtonModule],
})
export class GetComponent {
  #plaidConnectionService = inject(PlaidConnectionService);
  errors = new Array<string>();

  readonly id = input.required<number>();
  plaidConnection$ = new Observable<PlaidConnection>();

  constructor() {
    effect(() => this.plaidConnection$ = this.#plaidConnectionService.getPlaidConnection(this.id()));
  }
}
