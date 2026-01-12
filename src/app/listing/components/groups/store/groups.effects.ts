import { Injectable, inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { map, tap } from "rxjs";
import { ApiCreateVenueActions } from "../../../../apis/api-create-venue/actions";
import { ApiDeleteVenueActions } from "../../../../apis/api-delete-venue/actions";
import { ApiCreateConcertActions } from "../../../../apis/api-program-concert/actions";
import { ApiUpdateVenueActions } from "../../../../apis/api-update-venue/actions";
import { ApiGetVenuesActions } from "../../../../apis/api-get-all-venues/actions";
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiImportVenueActions } from "../../../../apis/api-import-excel/actions";

@Injectable()
export class AppGroupsEffects {
    private actions$ = inject(Actions);
    private snackBar = inject(MatSnackBar);

    createSuccess$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(ApiCreateVenueActions.createSuccess),
                tap(() => {

                    this.snackBar.open('Salle créée avec succès', 'OK', {
                        duration: 3000,
                        horizontalPosition: 'right',
                        verticalPosition: 'top',
                        panelClass: ['snack-success'],

                    });
                })
            ),
        { dispatch: false }
    );
    importSuccess$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(ApiImportVenueActions.importSuccess),
                tap(() => {
                    this.snackBar.open('Fichier importé en base de donées avec succès', 'OK', {
                        duration: 3000,
                        horizontalPosition: 'right',
                        verticalPosition: 'top',
                        panelClass: ['snack-success'],

                    });
                })
            ),
        { dispatch: false }
    );
    deleteSuccess$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(ApiDeleteVenueActions.deleteSuccess),
                tap(() => {
                    this.snackBar.open('Salle supprimée avec succès', 'OK', {
                        duration: 3000,
                        horizontalPosition: 'right',
                        verticalPosition: 'top',
                        panelClass: ['snack-success'],

                    });
                })
            ),
        { dispatch: false }
    );
    createConcertSuccess$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(ApiCreateConcertActions.createSuccess),
                tap(() => {
                    this.snackBar.open('Concert programé avec succès', 'OK', {
                        duration: 3000,
                        horizontalPosition: 'right',
                        verticalPosition: 'top',
                        panelClass: ['snack-success'],

                    });
                })
            ),
        { dispatch: false }
    );
    updateSuccess$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(ApiUpdateVenueActions.updateSuccess),
                tap(() => {
                    this.snackBar.open('Salle mise à jour avec succès', 'OK', {
                        duration: 3000,
                        horizontalPosition: 'right',
                        verticalPosition: 'top',
                        panelClass: ['snack-success'],
                    });
                })
            ),
        { dispatch: false }
    );
    onCreateSuccess$ = createEffect(() =>
        this.actions$.pipe(
            ofType(
                ApiCreateVenueActions.createSuccess,
                ApiDeleteVenueActions.deleteSuccess,
                ApiCreateConcertActions.createSuccess,
                ApiUpdateVenueActions.updateSuccess
            ),
            map(() => ApiGetVenuesActions.load())
        )
    );

}