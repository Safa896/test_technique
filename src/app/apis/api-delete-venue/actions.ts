import { createActionGroup, emptyProps, props } from '@ngrx/store';
export const ApiDeleteVenueActions = createActionGroup({
  source: '[Venue] Delete ',
  events: {
    Delete: props<{ venueId: number }>(),
    'Delete Success': emptyProps(),
    'Delete Failure': props<{ error: any }>()
  }
});
