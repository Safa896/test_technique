import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { ApiGetVenuesActions  } from './actions';
import { HttpService } from '../../../core/httpservice';


@Injectable()
export class ApiGetVenuesEffects {
  private actions$ = inject(Actions);
  private httpService = inject(HttpService);

  loadVenues$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApiGetVenuesActions.load),
      switchMap(() =>
        this.httpService.get('/api/halls').pipe(
          map(data => {
            return ApiGetVenuesActions.loadSuccess({ data });  
          }),
          catchError(err => of(ApiGetVenuesActions.loadFailure({ error: err }))) // Retourne l'action loadFailure en cas d'erreur
        )
      )
    )
  );
}




