import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore, StoreModule } from '@ngrx/store';

import { routes } from './app.routes';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { ApiGetVenuesEffects } from './apis/api-get-all-venues/effects';
import { provideEffects } from '@ngrx/effects';
import { HttpService } from '../core/httpservice';
import { provideHttpClient } from '@angular/common/http';
import { appGroupsReducerKey, appGroupsReducer } from './listing/components/groups/store/groups.reducer';
import { ApiDeleteVenueEffects } from './apis/api-delete-venue/effects';
import { ApiCreateVenueEffects } from './apis/api-create-venue/effects';
import { ApiUpdateVenueEffects } from './apis/api-update-venue/effects';
import { ApiGetConcertEffects } from './apis/api-get-concert/effects';
import { ApiCreateConcertEffects } from './apis/api-program-concert/effects';
import { ApiGetMusicProgramEffects } from './apis/api-get-music_program/effects';
import { ApiCreateMusicProgramEffects } from './apis/api-import-excel/effects';
import { AppGroupsEffects } from './listing/components/groups/store/groups.effects';
import { provideToastr } from 'ngx-toastr';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
     provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
    HttpService, provideHttpClient(), importProvidersFrom(BrowserModule),
    provideStore({
      [appGroupsReducerKey]: appGroupsReducer,
    }),
    provideEffects([AppGroupsEffects,ApiGetVenuesEffects,ApiDeleteVenueEffects,ApiCreateMusicProgramEffects,ApiCreateVenueEffects,ApiUpdateVenueEffects,ApiGetConcertEffects,ApiCreateConcertEffects,ApiGetMusicProgramEffects]),

  ]
};
