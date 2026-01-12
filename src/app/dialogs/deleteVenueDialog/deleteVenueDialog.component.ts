import { Component, Inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import {MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PrimaryRaisedButtonComponent } from '../../shared/primary-raised-button/primary-raised-button.component';
import { WarnRaisedButtonComponent } from '../../shared/warn-raised-button/warn-raised-button.component';
import { Store } from '@ngrx/store';
import { ApiDeleteVenueActions } from '../../apis/api-delete-venue/actions';


@Component({
  templateUrl: './deleteVenueDialog.component.html',
  standalone: true,
  imports: [CommonModule,WarnRaisedButtonComponent, PrimaryRaisedButtonComponent
   
  ],
})
export class DeleteVenueComponent {
  venueId: number;
 
  /**
   * Inject services
   *
   * @param dialogRef
   * @param data
   */
  constructor(
    public dialogRef: MatDialogRef<DeleteVenueComponent>,
    // @ts-ignore
    @Inject(MAT_DIALOG_DATA) data,private store:Store
  ) {
    this.venueId =data.venueId
  }

  /**
   * Dispatch action to delete venue
   */
  deleteVenue() {
    this.store.dispatch(ApiDeleteVenueActions.delete({ venueId: this.venueId }));

    this.dialogRef.close();
  }
}
