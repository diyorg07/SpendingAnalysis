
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
import { UpdatePlaidConnectionRequest } from "src/app/plaid-connections/models/request/update-plaid-connection-request";
import { PlaidConnection } from "src/app/plaid-connections/models/response/plaid-connection";
import { PlaidConnectionService } from "src/app/plaid-connections/services/plaid-connection.service";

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
  #plaidConnectionService = inject(PlaidConnectionService);
  #router = inject(Router);
  #activeRoute = inject(ActivatedRoute);
  #confirmationService = inject(ConfirmationService);
  #toast = inject(ToastService);
  #fb = inject(FormBuilder);
  #blockUi = inject(BlockUiService);

  errors = new Array<string>();

  form = this.#fb.group({
	// TODO: Update these fields to match the right parameters.
	userId: this.#fb.control("string", [Validators.required]),
	accessToken: this.#fb.control("string", [Validators.required]),
	itemId: this.#fb.control("string", [Validators.required]),
		createdDate: this.#fb.control(new Date(), [Validators.required]),
		lastSyncDate: this.#fb.control(new Date(), [Validators.required]),
	isActive: this.#fb.control(false, [Validators.required]),
  });

  readonly id = input.required<number>();
  plaidConnection$ = new Observable<PlaidConnection>();

  ngOnInit() {
    this.plaidConnection$ = this.#plaidConnectionService.getPlaidConnection(this.id()).pipe(
      tap(plaidConnection => this.form.patchValue(plaidConnection))
    );
  }

  saveClicked() {
    this.errors = [];

    const request = <UpdatePlaidConnectionRequest>this.form.value;

    this.#blockUi.show({ message: "Saving..." });
    this.#plaidConnectionService
      .updatePlaidConnection(this.id(), request)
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
        this.#plaidConnectionService.deletePlaidConnection(this.id())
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