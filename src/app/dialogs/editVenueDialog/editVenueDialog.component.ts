import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PrimaryRaisedButtonComponent } from '../../shared/primary-raised-button/primary-raised-button.component';
import { WarnRaisedButtonComponent } from '../../shared/warn-raised-button/warn-raised-button.component';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ApiCreateVenueActions } from '../../apis/api-create-venue/actions';
import { Store } from '@ngrx/store';
import { ApiUpdateVenueActions } from '../../apis/api-update-venue/actions';


@Component({
    templateUrl: './editVenueDialog.component.html',
    standalone: true,
    imports: [CommonModule, WarnRaisedButtonComponent, PrimaryRaisedButtonComponent, FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule]
})
export class EditVenueComponent implements OnInit {
    canEdit = false;
    canCreate = false;
    form!: FormGroup;
    IS_AVAILABLE = 'available';
    IS_NOT_AVAILABLE = 'not_available';
    venueId: number;
    constructor(
        public dialogRef: MatDialogRef<EditVenueComponent>, private store: Store,
        // @ts-ignore
        @Inject(MAT_DIALOG_DATA) public data
    ) {
        this.canEdit = data.canEdit;
        this.canCreate = data.canCreate;
        this.venueId = data.id;


    }
    ngOnInit() {
        this.form = new FormGroup({
            name: new FormControl(this.data?.name || 0, Validators.required),
            disponibility: new FormControl(this.data.disponibility === this.IS_AVAILABLE ? true : false, Validators.required),
            capacity: new FormControl(this.data?.capacity || 0, [Validators.required, Validators.min(1)]),
        });
    }

    closeDialog() {
        this.dialogRef.close();
    }

    createEditVenue() {

        if (this.form.valid) {
            if (this.canCreate) {
                this.store.dispatch(ApiCreateVenueActions.create({
                    name: this.form.value.name,
                    capacity: this.form.value.capacity,
                    disponibility: this.form.value.disponibility === this.IS_AVAILABLE ? true : false
                }))
            }
            if (this.canEdit) {
                this.store.dispatch(ApiUpdateVenueActions.update({
                    name: this.form.value.name,
                    capacity: this.form.value.capacity,
                    disponibility: this.form.value.disponibility,
                    venueId: this.venueId
                }))
            }
            const venueData = this.form.value;
            this.dialogRef.close(venueData); // renvoie les données au composant parent
        }
    }

}
