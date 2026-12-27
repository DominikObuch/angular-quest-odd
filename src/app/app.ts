import { Component } from '@angular/core';
import { UiKit } from './features/ui-kit/ui-kit';
import { AppLayout } from './layouts/app-layout/app-layout';

@Component({
  imports: [AppLayout, UiKit],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
