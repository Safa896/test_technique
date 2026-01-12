import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { HttpService } from '../../../core/httpservice';
import { ApiGetMusicProgramActions } from './actions';


@Injectable()
export class ApiGetMusicProgramEffects {
  private actions$ = inject(Actions);
  private httpService = inject(HttpService);

  loadMusicGroups$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApiGetMusicProgramActions.load),
      switchMap(() =>
        this.httpService.get('/api/music-groups').pipe(
          map(data => {
            return ApiGetMusicProgramActions.loadSuccess({ data });  
          }),
          catchError(err => of(ApiGetMusicProgramActions.loadFailure({ error: err }))) 
        )
      )
    )
  );
}




