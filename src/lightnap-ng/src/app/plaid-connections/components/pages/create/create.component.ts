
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
import { CreatePlaidConnectionRequest } from "src/app/plaid-connections/models/request/create-plaid-connection-request";
import { PlaidConnectionService } from "src/app/plaid-connections/services/plaid-connection.service";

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
  #plaidConnectionService = inject(PlaidConnectionService);
  #router = inject(Router);
  #activeRoute = inject(ActivatedRoute);
  #fb = inject(FormBuilder);
  #blockUi = inject(BlockUiService);

  errors = new Array<string>();

  form = this.#fb.group({
	// TODO: Update these fields to match the right parameters.
	userId: this.#fb.control("UserId", [Validators.required]),
	accessToken: this.#fb.control("AccessToken", [Validators.required]),
	itemId: this.#fb.control("ItemId", [Validators.required]),
	createdDate: this.#fb.control(new Date(), [Validators.required]),
	lastSyncDate: this.#fb.control(new Date(), [Validators.required]),
	isActive: this.#fb.control(false, [Validators.required]),
  });

  createClicked() {
    this.errors = [];

    const request = <CreatePlaidConnectionRequest>this.form.value;

    this.#blockUi.show({message: "Creating..."});
    this.#plaidConnectionService
      .createPlaidConnection(request)
      .pipe(finalize(() => this.#blockUi.hide()))
      .subscribe({
        next: plaidConnection => this.#router.navigate([plaidConnection.id], { relativeTo: this.#activeRoute.parent }),
        error: response => (this.errors = response.errorMessages),
      });
  }
}