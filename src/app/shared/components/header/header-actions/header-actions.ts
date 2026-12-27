import { Component, computed, input, output } from '@angular/core';
import { Icon } from '../../icon/icon';

@Component({
  imports: [Icon],
  selector: 'app-header-actions',
  styleUrl: './header-actions.scss',
  templateUrl: './header-actions.html',
})
export class HeaderActions {
  public readonly darkTheme = input(true);

  public readonly themeToggle = output<void>();

  protected readonly themeLabel = computed(() =>
    this.darkTheme() ? 'Switch to light theme' : 'Switch to dark theme',
  );
}
