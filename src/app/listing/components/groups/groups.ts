import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { filter, Observable } from 'rxjs';
import { DeleteVenueComponent } from '../../../dialogs/deleteVenueDialog/deleteVenueDialog.component';
import { EditVenueComponent } from '../../../dialogs/editVenueDialog/editVenueDialog.component';
import { FlexLayoutModule } from '@ngbracket/ngx-layout';
import { MatPaginator } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { UploadComponent } from '../upload/upload';
import { ProgramConcertComponent } from '../../../dialogs/programConcertDialog/programConcert.component';
import { ProgramConcertDetailsComponent } from '../../../dialogs/programConcertDetails/programConcertDetails.component';
import { Store } from '@ngrx/store';
import { ApiGetVenuesActions } from '../../../apis/api-get-all-venues/actions';
import { GroupsListingService } from './groups.service';
import { ApiGetConcertActions } from '../../../apis/api-get-concert/actions';

@Component({
  selector: 'app-groups',
  imports: [CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule, FlexLayoutModule, MatPaginator, MatCardModule, UploadComponent,

  ],
  providers: [GroupsListingService],
  templateUrl: './groups.html',
  styleUrl: './groups.scss',
})
export class GroupListComponent implements OnInit, AfterViewInit {
  displayedColumns = ['venue_number', 'capacity', 'disponibility', 'actions'];
  rooms$!: Observable<any>;
  dataSource!: MatTableDataSource<any>;
  pageSize = 5;
  pageSizeOptions = [5, 10, 20];

  @ViewChild(MatPaginator) paginator!: MatPaginator;  // ViewChild to get the paginator


  constructor(public dialog: MatDialog, private store: Store, private service: GroupsListingService
  ) {

  }

  ngOnInit(): void {
    this.store.dispatch(ApiGetVenuesActions.load())

    this.rooms$ = this.service.getAllConcertHalls();
    // Transform the observable into MatTableDataSource
    this.rooms$.subscribe(data => {
      this.dataSource = new MatTableDataSource(data);  // Assign data to MatTableDataSource
      this.dataSource.paginator = this.paginator;     // Link the paginator to the data source
    });
  }
  ngAfterViewInit(): void {
    if (this.dataSource) {
      this.dataSource.paginator = this.paginator;
    }
  }

  showDeleteVenueDialog(room: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      venueId: room.id,
    }
    dialogConfig.panelClass = 'custom-dialog'

    this.dialog
      .open(DeleteVenueComponent, dialogConfig)
      .afterClosed()
      .pipe(filter(accept => accept))

  }
  showCreateEditVenueDialog(canCreate: boolean, canEdit: boolean, room?: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      canCreate: canCreate,
      canEdit: canEdit,
      ...room && { name: room.name, capacity: room.capacity, disponibility: room.disponibility, id: room.id }
    };
    dialogConfig.panelClass = 'custom-dialog'

    this.dialog
      .open(EditVenueComponent, dialogConfig)
      .afterClosed()
      .pipe(filter(accept => accept))

  }
  programConcert(room: { name: any; capacity: any; disponibility: any; id: any; }) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      name: room.name,
      id: room.id

    };
    dialogConfig.panelClass = 'custom-dialog'

    this.dialog
      .open(ProgramConcertComponent, dialogConfig)
      .afterClosed()
      .pipe(filter(accept => accept))

  }
  programConcertDetails(row: { id: any; }) {

    this.store.dispatch(ApiGetConcertActions.load({ hallId: row.id }))
    this.dialog
      .open(ProgramConcertDetailsComponent, { panelClass: 'custom-dialog' })
      .afterClosed()
      .pipe(filter(accept => accept))

  }
  // Handle page change event
  pageChanged(event: any): void {
    this.dataSource.paginator = this.paginator;
  }
}
