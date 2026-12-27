import { Component, computed, input } from '@angular/core';

export type IconName = 'chevron-down' | 'moon' | 'search';

@Component({
  selector: 'app-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
})
export class Icon {
  public readonly name = input.required<IconName>();

  protected readonly maskImage = computed(() => `url("assets/icons/${this.name()}.svg")`);
}
