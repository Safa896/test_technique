import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Store } from '@ngrx/store';
import { ApiImportVenueActions } from '../../../apis/api-import-excel/actions';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-upload',
  imports: [MatButtonModule,
    MatIconModule,
    MatTooltipModule],
  templateUrl: './upload.html',
  styleUrl: './upload.scss',
})
export class UploadComponent {
  constructor(private store: Store, private snackBar: MatSnackBar,private http:HttpClient) { }

  onFileChange(event: any): void {
    const file = event.target.files[0]; // Le fichier Excel sélectionné
    if (file) {
      if (file.name !== 'Test Technique.xlsx') {
        this.snackBar.open('Seul le fichier Test Technique.xlsx est autorisé', 'Error', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',

        });
        event.target.value = ''; // réinitialiser le champ
        return;
      }
      const formData = new FormData();
      formData.append('excel_file', file, file.name); // Ajouter le fichier à la requête

      // Envoi du fichier à l'API Symfony
      this.uploadExcel(formData);
    }
  }

  uploadExcel(formData: FormData): void {
    this.store.dispatch(ApiImportVenueActions.import({ formData }));
  }


}
