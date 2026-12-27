import { Component, signal } from '@angular/core';
import { SidebarMotivationalCard } from '../../layouts/sidebar/sidebar-motivational-card/sidebar-motivational-card';
import { SidebarNavItem } from '../../layouts/sidebar/sidebar-nav-item/sidebar-nav-item';
import { Button, ButtonSize, ButtonVariant } from '../../shared/components/button/button';
import { HeaderBrand } from '../../shared/components/header/header-brand/header-brand';
import { HeaderSearch } from '../../shared/components/header/header-search/header-search';
import { HeaderUserProfile } from '../../shared/components/header/header-user-profile/header-user-profile';
import { HEADER_USER_MOCK } from '../../shared/mocks/header-user.mock';
import {
  COMMUNITY_TASKS_MOCK,
  COURSES_MOCK,
  NAV_ITEM_MOCK,
  NESTED_NAV_ITEM_MOCK,
} from './ui-kit.mock';

@Component({
  imports: [
    Button,
    HeaderBrand,
    HeaderSearch,
    HeaderUserProfile,
    SidebarMotivationalCard,
    SidebarNavItem,
  ],
  selector: 'app-ui-kit',
  styleUrl: './ui-kit.scss',
  templateUrl: './ui-kit.html',
})
export class UiKit {
  protected readonly variants: ButtonVariant[] = [
    'primary',
    'secondary',
    'success',
    'danger',
    'ghost',
  ];
  protected readonly sizes: ButtonSize[] = ['sm', 'md', 'lg'];
  protected readonly courses = COURSES_MOCK;
  protected readonly communityTasks = COMMUNITY_TASKS_MOCK;
  protected readonly navItem = NAV_ITEM_MOCK;
  protected readonly nestedNavItem = NESTED_NAV_ITEM_MOCK;
  protected readonly user = HEADER_USER_MOCK;

  protected readonly pressedCount = signal(0);
  protected readonly activeChildId = signal('components');

  protected countPress(): void {
    this.pressedCount.update((count) => count + 1);
  }
}
