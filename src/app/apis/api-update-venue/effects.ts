import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ApiUpdateVenueActions } from './actions';
import { HttpService } from '../../../core/httpservice';

@Injectable()
export class ApiUpdateVenueEffects {
    private actions$ = inject(Actions);
    private httpService = inject(HttpService);

    // @ts-ignore
    UpdateVenue$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ApiUpdateVenueActions.update),
            switchMap(({ capacity, name, disponibility,venueId }) =>
                this.httpService
                    .put('/api/halls/' + venueId, {
                        name: name,
                        disponibility: disponibility,
                        capacity: capacity
                    })
                    .pipe(
                        map(() => {
                            return ApiUpdateVenueActions.updateSuccess();
                        }),
                        catchError(err => of(ApiUpdateVenueActions.updateFailure({ error: err })))
                    )
            )
        )
    );


}
