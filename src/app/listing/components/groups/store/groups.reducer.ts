import { createReducer, createSelector, on } from '@ngrx/store';
import { ApiGetVenuesActions } from '../../../../apis/api-get-all-venues/actions';
import { ApiGetMusicProgramActions } from '../../../../apis/api-get-music_program/actions';
import { ApiGetConcertActions } from '../../../../apis/api-get-concert/actions';

export const appGroupsReducerKey = 'app|Groups';

const initialState = {
    salles: [],
    music_groups: [],
    concert:{}
};

export const appGroupsReducer = createReducer(
    initialState,


    on(ApiGetVenuesActions.loadSuccess, (state, { data }) => ({
        ...state,
        salles: data,
    })),
    on(ApiGetMusicProgramActions.loadSuccess, (state, { data }) => ({
        ...state,
        music_groups: data,
    })),
     on(ApiGetConcertActions.loadSuccess, (state, { data }) => ({
        ...state,
        concert: data,
    }))
);

const selectAppGroups = (state: { [x: string]: any; }) => state[appGroupsReducerKey];

export const getAppGroupsSelector = () => ({
    data: createSelector(selectAppGroups, state => state?.salles),
    music_groups: createSelector(selectAppGroups, state => state?.music_groups),
    concert: createSelector(selectAppGroups, state => state?.concert)

});
