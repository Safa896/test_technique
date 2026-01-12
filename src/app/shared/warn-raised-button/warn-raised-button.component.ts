import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-warn-raised-button',
  templateUrl: './warn-raised-button.component.html',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDividerModule, MatIconModule]
})
export class WarnRaisedButtonComponent {
  @Input() isCloseButton=false;
  @Output() buttonAction = new EventEmitter();
}
