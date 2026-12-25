import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { NavItem } from '../../../core/models/nav-item.model';
import { Icon } from '../../../shared/components/icon/icon';

@Component({
  imports: [Icon],
  selector: 'app-sidebar-nav-item',
  styleUrl: './sidebar-nav-item.scss',
  templateUrl: './sidebar-nav-item.html',
})
export class SidebarNavItem {
  public readonly item = input.required<NavItem>();
  public readonly active = input(false);
  public readonly activeChildId = input('');

  public readonly itemSelected = output<string>();

  protected readonly children = computed(() => this.item().children ?? []);
  protected readonly hasActiveChild = computed(() =>
    this.children().some((child) => child.id === this.activeChildId()),
  );

  protected readonly expanded = linkedSignal<boolean, boolean>({
    source: this.hasActiveChild,
    computation: (hasActiveChild, previous) => hasActiveChild || (previous?.value ?? false),
  });

  protected toggle(): void {
    this.expanded.update((expanded) => !expanded);
  }
}
