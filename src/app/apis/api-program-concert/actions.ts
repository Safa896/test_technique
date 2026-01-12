import { createActionGroup, emptyProps, props } from '@ngrx/store';

type Props = { 
  title: string,
  programmedDate: string, 
  startTime: string,      
  endTime: string,         
  salle: string,           
  groupId: number,        
  hallId: number
}


export const ApiCreateConcertActions = createActionGroup({
  source: 'Create Concert',
  events: {
    Create: props<Props>(),
    'Create Success': emptyProps(),
    'Create Failure': props<{ error: any }>()
  }
});
