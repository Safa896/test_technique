import {  createActionGroup, emptyProps, props } from '@ngrx/store';

type Props = { name: string,
disponibility: boolean,
capacity: number ,venueId:number};

export const ApiUpdateVenueActions = createActionGroup({
  source: 'Update Venue',
  events: {
    Update: props<Props>(),
    'Update Success': emptyProps(),
    'Update Failure': props<{ error: any }>()
  }
});
