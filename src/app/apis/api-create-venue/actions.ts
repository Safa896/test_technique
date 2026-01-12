import { createActionGroup, emptyProps, props } from '@ngrx/store';

type Props = { name: string,
disponibility: boolean,
capacity: number };

export const ApiCreateVenueActions = createActionGroup({
  source: 'Create Venue',
  events: {
    Create: props<Props>(),
    'Create Success': emptyProps(),
    'Create Failure': props<{ error: any }>()
  }
});
