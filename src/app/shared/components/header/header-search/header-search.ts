import { Component, input } from '@angular/core';
import { Icon } from '../../icon/icon';

@Component({
  imports: [Icon],
  selector: 'app-header-search',
  styleUrl: './header-search.scss',
  templateUrl: './header-search.html',
})
export class HeaderSearch {
  public readonly query = input('');
  public readonly placeholder = input('Search courses, lessons, or topics...');
}
