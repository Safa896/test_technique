import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ApiCreateVenueActions } from './actions';
import { HttpService } from '../../../core/httpservice';

@Injectable()
export class ApiCreateVenueEffects {
    private actions$ = inject(Actions);
    private httpService = inject(HttpService);

    // @ts-ignore
    createVenue$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ApiCreateVenueActions.create),
            switchMap(({ capacity, name, disponibility }) =>
                this.httpService
                    .post('/api/halls', {
                        name: name,
                        disponibility: disponibility,
                        capacity: capacity
                    })
                    .pipe(
                        map(() => {
                            return ApiCreateVenueActions.createSuccess();
                        }),
                        catchError(err => of(ApiCreateVenueActions.createFailure({ error: err })))
                    )
            )
        )
    );


}
