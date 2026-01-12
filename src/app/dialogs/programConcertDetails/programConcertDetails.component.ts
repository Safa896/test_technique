import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { provideNativeDateAdapter } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { WarnRaisedButtonComponent } from '../../shared/warn-raised-button/warn-raised-button.component';
import { GroupsListingService } from '../../listing/components/groups/groups.service';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';

@Component({
    templateUrl: './programConcertDetails.component.html',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatChipsModule, WarnRaisedButtonComponent],
    providers: [provideNativeDateAdapter(), GroupsListingService],
    styleUrl: './programConcertDetails.component.scss',

})
export class ProgramConcertDetailsComponent implements OnInit {

    concert$!: Observable<any>;

    constructor(
        public dialogRef: MatDialogRef<ProgramConcertDetailsComponent>, private service: GroupsListingService,
        // @ts-ignore
        @Inject(MAT_DIALOG_DATA) public data, private store: Store
    ) {
    }
    ngOnInit() {
        this.concert$ = this.service.getConcert()
    }
    closeDialog() {
        this.dialogRef.close();
    }
}
