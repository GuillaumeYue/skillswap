import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-error-alert',
  imports: [],
  templateUrl: './error-alert.html',
  styleUrl: './error-alert.scss',
})
export class ErrorAlertComponent {
  @Input() message: string | null = null;
}
