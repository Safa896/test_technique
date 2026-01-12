import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ApiDeleteVenueActions } from './actions';
import { HttpService } from '../../../core/httpservice';

@Injectable()
export class ApiDeleteVenueEffects {
     private actions$ = inject(Actions);
  private httpService = inject(HttpService);

  // @ts-ignore
  deleteVenue$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApiDeleteVenueActions.delete),
      switchMap(({ venueId }) => {
        return this.httpService.delete('/api/halls/' + venueId).pipe(
          map(() => {
            return ApiDeleteVenueActions.deleteSuccess();
          }),
          catchError(error =>
            of(
              ApiDeleteVenueActions.deleteFailure({
                error
              })
            )
          )
        );
      })
    )
  );


}
