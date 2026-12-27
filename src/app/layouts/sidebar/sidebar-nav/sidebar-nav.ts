import { Component, input, output } from '@angular/core';
import { NavItem } from '../../../core/models/nav-item.model';
import { SidebarNavItem } from '../sidebar-nav-item/sidebar-nav-item';

@Component({
  imports: [SidebarNavItem],
  selector: 'app-sidebar-nav',
  styleUrl: './sidebar-nav.scss',
  templateUrl: './sidebar-nav.html',
})
export class SidebarNav {
  public readonly items = input.required<NavItem[]>();
  public readonly activeItem = input('');

  public readonly activeItemChange = output<string>();
}
