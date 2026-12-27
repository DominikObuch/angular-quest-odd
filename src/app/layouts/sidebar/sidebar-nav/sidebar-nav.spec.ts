import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NavItem } from '../../../core/models/nav-item.model';
import { SidebarNavItem } from '../sidebar-nav-item/sidebar-nav-item';
import { SidebarNav } from './sidebar-nav';

const items: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  {
    id: 'topics',
    label: 'Topics',
    icon: 'topics',
    children: [{ id: 'signals', label: 'Signals' }],
  },
];

describe('SidebarNav', () => {
  let fixture: ComponentFixture<SidebarNav>;
  let element: HTMLElement;

  function getItems(): SidebarNavItem[] {
    return fixture.debugElement
      .queryAll(By.directive(SidebarNavItem))
      .map((debugElement) => debugElement.componentInstance as SidebarNavItem);
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(SidebarNav);
    fixture.componentRef.setInput('items', items);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render a labelled navigation landmark', () => {
    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe('Primary navigation');
  });

  it('should delegate every item to SidebarNavItem with nothing active by default', () => {
    expect(getItems().map((item) => item.item())).toEqual(items);
    expect(element.querySelector('[aria-current]')).toBeNull();
  });

  it('should render no items for an empty array', async () => {
    fixture.componentRef.setInput('items', []);
    await fixture.whenStable();

    expect(getItems()).toHaveLength(0);
  });

  it('should activate only the matching item', async () => {
    fixture.componentRef.setInput('activeItem', 'dashboard');
    await fixture.whenStable();

    expect(getItems().map((item) => item.active())).toEqual([true, false]);
  });

  it('should activate a nested item', async () => {
    fixture.componentRef.setInput('activeItem', 'signals');
    await fixture.whenStable();

    const current = element.querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0].textContent?.trim()).toBe('Signals');
  });

  it('should forward the selected item id', () => {
    const selectedIds: string[] = [];
    fixture.componentInstance.activeItemChange.subscribe((id) => selectedIds.push(id));
    element.querySelector('button')?.click();

    expect(selectedIds).toEqual(['dashboard']);
  });
});
