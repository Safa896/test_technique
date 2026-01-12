import { createActionGroup, props } from '@ngrx/store';


export const ApiGetConcertActions = createActionGroup({
    source: 'Api Get Concert',
    events: {
        Load: props<{ hallId: number }>(),
        'Load Success': props<{ data: any }>(),
        'Load Failure': props<{ error: any }>()
    }
});
