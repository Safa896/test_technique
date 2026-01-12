import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ApiCreateConcertActions } from './actions';
import { HttpService } from '../../../core/httpservice';

@Injectable()
export class ApiCreateConcertEffects {
    private actions$ = inject(Actions);
    private httpService = inject(HttpService);

    // @ts-ignore
    createConcert$ = createEffect(() =>
        this.actions$.pipe(
            ofType(ApiCreateConcertActions.create),
            switchMap(({ title,
                programmedDate,
                startTime,
                endTime,
                salle,
                groupId,
                hallId }) =>
                this.httpService
                    .post('/api/concerts', {
                        title,
                        programmedDate,
                        startTime,
                        endTime,
                        salle,
                        groupId,
                        hallId
                    })
                    .pipe(
                        map(() => {
                            return ApiCreateConcertActions.createSuccess();
                        }),
                        catchError(err => of(ApiCreateConcertActions.createFailure({ error: err })))
                    )
            )
        )
    );


}
