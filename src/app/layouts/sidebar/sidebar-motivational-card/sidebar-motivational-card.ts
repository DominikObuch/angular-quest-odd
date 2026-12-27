import { Component, input, output } from '@angular/core';
import { Button } from '../../../shared/components/button/button';

@Component({
  imports: [Button],
  selector: 'app-sidebar-motivational-card',
  styleUrl: './sidebar-motivational-card.scss',
  templateUrl: './sidebar-motivational-card.html',
})
export class SidebarMotivationalCard {
  public readonly title = input('Master Angular');
  public readonly text = input('Keep going and complete the next lesson!');
  public readonly buttonLabel = input('Continue learning');

  public readonly action = output<void>();
}
