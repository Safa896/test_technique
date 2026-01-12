import { createActionGroup, emptyProps, props } from '@ngrx/store';


export const ApiGetVenuesActions = createActionGroup({
  source: 'Api Get Venues',
  events: {
    Load: emptyProps(),
    'Load Success': props<{data: any}>(),
    'Load Failure': props<{ error: any }>()
  }
});
