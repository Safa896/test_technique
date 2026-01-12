import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { HttpService } from '../../../core/httpservice';
import { ApiGetConcertActions } from './actions';


@Injectable()
export class ApiGetConcertEffects {
    private actions$ = inject(Actions);
    private httpService = inject(HttpService);

   loadConcert$ = createEffect(() =>
    this.actions$.pipe(
        ofType(ApiGetConcertActions.load),  // Écoute l'action 'load' pour démarrer l'effet
        switchMap(({ hallId }) => {
            return this.httpService.get('/api/concerts/hall/' + hallId).pipe(
                map(data => {
                    return ApiGetConcertActions.loadSuccess({ data });  // Retourne une action de succès avec les données
                }),
                catchError(err => {
                    return of(ApiGetConcertActions.loadFailure({ error: err }));  // Retourne une action d'échec avec l'erreur
                })
            );
        })
    )
);

}




