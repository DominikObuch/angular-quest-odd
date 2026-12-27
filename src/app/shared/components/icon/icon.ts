import { Component, computed, input } from '@angular/core';

export type IconName =
  | 'admin'
  | 'chevron-down'
  | 'chevron-right'
  | 'community'
  | 'dashboard'
  | 'moon'
  | 'practice'
  | 'profile'
  | 'quizzes'
  | 'search'
  | 'tasks'
  | 'topics';

@Component({
  selector: 'app-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
})
export class Icon {
  public readonly name = input.required<IconName>();

  protected readonly maskImage = computed(() => `url("assets/icons/${this.name()}.svg")`);
}
