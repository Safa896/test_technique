import { createActionGroup, emptyProps, props } from '@ngrx/store';

type Props = { formData:any};

export const ApiImportVenueActions = createActionGroup({
  source: 'Import Venue',
  events: {
    Import: props<Props>(),
    'Import Success': emptyProps(),
    'Import Failure': props<{ error: any }>()
  }
});
