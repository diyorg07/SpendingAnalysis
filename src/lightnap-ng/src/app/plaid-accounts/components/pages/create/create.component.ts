
import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { BlockUiService, ErrorListComponent } from "@core";
import { ButtonModule } from "primeng/button";
import { DatePickerModule } from "primeng/datepicker";
import { CardModule } from "primeng/card";
import { CheckboxModule } from "primeng/checkbox";
import { InputNumberModule } from "primeng/inputnumber";
import { InputTextModule } from "primeng/inputtext";
import { finalize } from "rxjs";
import { CreatePlaidAccountRequest } from "src/app/plaid-accounts/models/request/create-plaid-account-request";
import { PlaidAccountService } from "src/app/plaid-accounts/services/plaid-account.service";

@Component({
  standalone: true,
  templateUrl: "./create.component.html",
  imports: [
    CommonModule,
    CardModule,
    ReactiveFormsModule,
    RouterLink,
    DatePickerModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    CheckboxModule,
    ErrorListComponent,
  ],
})
export class CreateComponent {
  #plaidAccountService = inject(PlaidAccountService);
  #router = inject(Router);
  #activeRoute = inject(ActivatedRoute);
  #fb = inject(FormBuilder);
  #blockUi = inject(BlockUiService);

  errors = new Array<string>();

  form = this.#fb.group({
	// TODO: Update these fields to match the right parameters.
	plaidConnectionId: this.#fb.control(0, [Validators.required]),
	accountId: this.#fb.control("AccountId", [Validators.required]),
	name: this.#fb.control("Name", [Validators.required]),
	type: this.#fb.control("Type", [Validators.required]),
	subtype: this.#fb.control("Subtype", [Validators.required]),
	balance: this.#fb.control(0, []),
	lastUpdated: this.#fb.control(new Date(), [Validators.required]),
  });

  createClicked() {
    this.errors = [];

    const request = <CreatePlaidAccountRequest>this.form.value;

    this.#blockUi.show({message: "Creating..."});
    this.#plaidAccountService
      .createPlaidAccount(request)
      .pipe(finalize(() => this.#blockUi.hide()))
      .subscribe({
        next: plaidAccount => this.#router.navigate([plaidAccount.id], { relativeTo: this.#activeRoute.parent }),
        error: response => (this.errors = response.errorMessages),
      });
  }
}