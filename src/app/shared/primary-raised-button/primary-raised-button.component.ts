import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, HostListener, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'app-primary-raised-button',
  templateUrl: './primary-raised-button.component.html',
  standalone: true,
  imports: [CommonModule,MatIconModule,MatButtonModule]
})
export class PrimaryRaisedButtonComponent implements OnInit, OnDestroy {
  @Input() buttonLabel ='';
  @Input() buttonIcon='';
  @Input() debounceTime = 500;
  @Output() buttonAction = new EventEmitter();

  private readonly clicks = new Subject();
  private subscription: Subscription = new Subscription;

  ngOnInit() {
    this.subscription = this.clicks.pipe(debounceTime(this.debounceTime)).subscribe(e => this.buttonAction.emit(e));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  /**
   * Delay consecutive click events to prevent API multiple calls
   */
  @HostListener('click', ['$event'])
  clickEvent(event:any) {
    event.preventDefault();
    event.stopPropagation();
    this.clicks.next(event);
  }
}
