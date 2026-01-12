import { createActionGroup, emptyProps, props } from '@ngrx/store';


export const ApiGetMusicProgramActions = createActionGroup({
  source: 'Api Get MusicProgram',
  events: {
    Load: emptyProps(),
    'Load Success': props<{data: any}>(),
    'Load Failure': props<{ error: any }>()
  }
});
