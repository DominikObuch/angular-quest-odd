import { Component, DOCUMENT, effect, inject, signal } from '@angular/core';
import { Header } from '../../shared/components/header/header';
import { Footer } from '../footer/footer';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  imports: [Footer, Header, Sidebar],
  selector: 'app-layout',
  styleUrl: './app-layout.scss',
  templateUrl: './app-layout.html',
})
export class AppLayout {
  private readonly document = inject(DOCUMENT);

  protected readonly darkTheme = signal(true);

  constructor() {
    effect(() => {
      this.document.documentElement.dataset['theme'] = this.darkTheme() ? 'dark' : 'light';
    });
  }

  protected toggleTheme(): void {
    this.darkTheme.update((darkTheme) => !darkTheme);
  }
}
