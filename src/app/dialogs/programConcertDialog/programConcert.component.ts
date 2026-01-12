import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PrimaryRaisedButtonComponent } from '../../shared/primary-raised-button/primary-raised-button.component';
import { WarnRaisedButtonComponent } from '../../shared/warn-raised-button/warn-raised-button.component';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ApiCreateConcertActions } from '../../apis/api-program-concert/actions';
import { Store } from '@ngrx/store';
import { GroupsListingService } from '../../listing/components/groups/groups.service';
import { ApiGetMusicProgramActions } from '../../apis/api-get-music_program/actions';
import { Observable } from 'rxjs';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
    templateUrl: './programConcert.component.html',
    standalone: true,
    imports: [CommonModule, MatCheckboxModule, WarnRaisedButtonComponent, PrimaryRaisedButtonComponent, FormsModule, MatDatepickerModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule],
    providers: [provideNativeDateAdapter(), GroupsListingService],
})
export class ProgramConcertComponent implements OnInit {
    canEdit = false;
    canCreate = false;
    form!: FormGroup;
    musicGroups$!: Observable<any>;
    constructor(
        public dialogRef: MatDialogRef<ProgramConcertComponent>, private store: Store, private service: GroupsListingService,
        // @ts-ignore
        @Inject(MAT_DIALOG_DATA) public data,
    ) {


    }
    ngOnInit() {
        this.store.dispatch(ApiGetMusicProgramActions.load())
        this.musicGroups$ = this.service.getAllMusicGroups()
        this.form = new FormGroup({
            title: new FormControl('', Validators.required),
            music_group: new FormControl('', Validators.required),
            programmedDate: new FormControl('', [Validators.required]),
            startTime: new FormControl('', [Validators.required]),
            endTime: new FormControl('', [Validators.required]),
            salle: new FormControl(this.data.name, [Validators.required])
        });
    }

    closeDialog() {
        this.dialogRef.close();
    }

    programConcert() {
        if (this.form.valid) {
            const venueData = this.form.value;
            this.store.dispatch(ApiCreateConcertActions.create({
                title: this.form.value.title,
                programmedDate: this.form.value.programmedDate,
                startTime: this.form.value.startTime,
                endTime: this.form.value.endTime,
                salle: this.form.value.salle,
                groupId: this.form.value.music_group,
                hallId: this.data.id
            }))
            this.dialogRef.close(venueData); // renvoie les données au composant parent
        }
    }
    isSelected(groupId: number): boolean {
        return this.form.value.music_group && this.form.value.music_group.includes(groupId);
    }

    // Handle checkbox change
    onCheckboxChange(event: any, groupId: number): void {
        const selectedGroups = this.form.value.music_group || [];

        if (event.checked) {
            selectedGroups.push(groupId); // Add group ID to array
        } else {
            const index = selectedGroups.indexOf(groupId);
            if (index > -1) {
                selectedGroups.splice(index, 1); // Remove group ID from array
            }
        }

        // Update the form control with the new list of selected group IDs
        this.form.patchValue({
            music_group: selectedGroups,
        });
    }
}
