
import { CommonModule } from "@angular/common";
import { Component, inject, input, OnInit } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ApiResponseComponent, BlockUiService, ConfirmPopupComponent, ErrorListComponent, ToastService } from "@core";
import { ConfirmationService } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { DatePickerModule } from "primeng/datepicker";
import { CardModule } from "primeng/card";
import { CheckboxModule } from "primeng/checkbox";
import { InputNumberModule } from "primeng/inputnumber";
import { InputTextModule } from "primeng/inputtext";
import { finalize, Observable, tap } from "rxjs";
import { UpdatePlaidAccountRequest } from "src/app/plaid-accounts/models/request/update-plaid-account-request";
import { PlaidAccount } from "src/app/plaid-accounts/models/response/plaid-account";
import { PlaidAccountService } from "src/app/plaid-accounts/services/plaid-account.service";

@Component({
  standalone: true,
  templateUrl: "./edit.component.html",
  imports: [
    CommonModule,
    CardModule,
    ReactiveFormsModule,
    ApiResponseComponent,
    ConfirmPopupComponent,
    RouterLink,
    DatePickerModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    CheckboxModule,
    ErrorListComponent,
  ],
})
export class EditComponent implements OnInit {
  #plaidAccountService = inject(PlaidAccountService);
  #router = inject(Router);
  #activeRoute = inject(ActivatedRoute);
  #confirmationService = inject(ConfirmationService);
  #toast = inject(ToastService);
  #fb = inject(FormBuilder);
  #blockUi = inject(BlockUiService);

  errors = new Array<string>();

  form = this.#fb.group({
	// TODO: Update these fields to match the right parameters.
	plaidConnectionId: this.#fb.control(0, [Validators.required]),
	accountId: this.#fb.control("string", [Validators.required]),
	name: this.#fb.control("string", [Validators.required]),
	type: this.#fb.control("string", [Validators.required]),
	subtype: this.#fb.control("string", [Validators.required]),
	balance: this.#fb.control(0, []),
		lastUpdated: this.#fb.control(new Date(), [Validators.required]),
  });

  readonly id = input.required<number>();
  plaidAccount$ = new Observable<PlaidAccount>();

  ngOnInit() {
    this.plaidAccount$ = this.#plaidAccountService.getPlaidAccount(this.id()).pipe(
      tap(plaidAccount => this.form.patchValue(plaidAccount))
    );
  }

  saveClicked() {
    this.errors = [];

    const request = <UpdatePlaidAccountRequest>this.form.value;

    this.#blockUi.show({ message: "Saving..." });
    this.#plaidAccountService
      .updatePlaidAccount(this.id(), request)
      .pipe(finalize(() => this.#blockUi.hide()))
      .subscribe({
        next: () => this.#toast.success("Updated successfully"),
        error: response => (this.errors = response.errorMessages),
      });
  }
  
  deleteClicked(event: any) {
    this.errors = [];

    this.#confirmationService.confirm({
      header: "Confirm Delete Item",
      message: `Are you sure that you want to delete this item?`,
      target: event.target,
      key: "delete",
      accept: () => {
        this.#blockUi.show({ message: "Deleting..." });
        this.#plaidAccountService.deletePlaidAccount(this.id())
          .pipe(finalize(() => this.#blockUi.hide()))
          .subscribe({
            next: () => {
              this.#toast.success("Deleted successfully");
              this.#router.navigate(["."], { relativeTo: this.#activeRoute.parent });
            },
            error: response => this.errors = response.errorMessages
          });
      },
    });
  }
}