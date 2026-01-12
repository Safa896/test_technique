import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { ApiImportVenueActions } from './actions';
import { HttpService } from '../../../core/httpservice';

@Injectable()
export class ApiCreateMusicProgramEffects {
    private actions$ = inject(Actions);
    private httpService = inject(HttpService);

    // @ts-ignore
    createMusicProgram$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ApiImportVenueActions.import),
            switchMap(({ formData }) =>
                this.httpService.postFormData('/api/import', formData).pipe(
                    map(() => ApiImportVenueActions.importSuccess()),
                    catchError(err => of(ApiImportVenueActions.importFailure({ error: err })))
                ))
        )
    );




}
