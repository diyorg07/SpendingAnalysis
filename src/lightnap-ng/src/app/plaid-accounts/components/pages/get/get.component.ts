
import { CommonModule } from "@angular/common";
import { Component, effect, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ApiResponseComponent } from "@core";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { Observable } from "rxjs";
import { PlaidAccount } from "src/app/plaid-accounts/models/response/plaid-account";
import { PlaidAccountService } from "src/app/plaid-accounts/services/plaid-account.service";

@Component({
  standalone: true,
  templateUrl: "./get.component.html",
  imports: [CommonModule, CardModule, RouterLink, ApiResponseComponent, ButtonModule],
})
export class GetComponent {
  #plaidAccountService = inject(PlaidAccountService);
  errors = new Array<string>();

  readonly id = input.required<number>();
  plaidAccount$ = new Observable<PlaidAccount>();

  constructor() {
    effect(() => this.plaidAccount$ = this.#plaidAccountService.getPlaidAccount(this.id()));
  }
}
