import { Store } from '@ngrx/store';
import { getAppGroupsSelector } from './store/groups.reducer';
import { Injectable } from '@angular/core';

@Injectable()
export class GroupsListingService  {
    constructor(private store:Store){

    }
  getAllConcertHalls() {
    return this.store.select(getAppGroupsSelector().data);
  }
  getAllMusicGroups() {
    return this.store.select(getAppGroupsSelector().music_groups);
  }
  getConcert() {
    return this.store.select(getAppGroupsSelector().concert);
  }
}