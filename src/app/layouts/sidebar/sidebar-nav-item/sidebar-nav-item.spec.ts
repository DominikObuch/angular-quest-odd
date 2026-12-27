import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavItem } from '../../../core/models/nav-item.model';
import { SidebarNavItem } from './sidebar-nav-item';

const leaf: NavItem = { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' };
const parent: NavItem = {
  id: 'topics',
  label: 'Topics',
  icon: 'topics',
  children: [
    { id: 'signals', label: 'Signals' },
    { id: 'rxjs', label: 'RxJS' },
  ],
};

describe('SidebarNavItem', () => {
  let fixture: ComponentFixture<SidebarNavItem>;
  let element: HTMLElement;
  let selectedIds: string[];

  async function render(inputs: Record<string, unknown>): Promise<void> {
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    await fixture.whenStable();
  }

  function getButton(): HTMLButtonElement {
    return element.querySelector('.sidebarNavItem') as HTMLButtonElement;
  }

  function getSubitems(): HTMLButtonElement[] {
    return Array.from(element.querySelectorAll<HTMLButtonElement>('ul > li > button'));
  }

  async function clickParent(): Promise<void> {
    getButton().click();
    await fixture.whenStable();
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(SidebarNavItem);
    element = fixture.nativeElement as HTMLElement;
    selectedIds = [];
    fixture.componentInstance.itemSelected.subscribe((id) => selectedIds.push(id));
  });

  it('should render an inactive item with its label and icon', async () => {
    await render({ item: leaf });

    expect(getButton().textContent?.trim()).toBe('Dashboard');
    expect(element.querySelector<HTMLElement>('.icon')?.style.maskImage).toContain('dashboard.svg');
    expect(getButton().classList).not.toContain('sidebarNavItem--active');
    expect(getButton().hasAttribute('aria-current')).toBe(false);
    expect(getButton().hasAttribute('aria-expanded')).toBe(false);
  });

  it('should mark the active item', async () => {
    await render({ item: leaf, active: true });

    expect(getButton().classList).toContain('sidebarNavItem--active');
    expect(getButton().getAttribute('aria-current')).toBe('page');
  });

  it('should emit the item id when activated', async () => {
    await render({ item: leaf });
    getButton().click();

    expect(selectedIds).toEqual(['dashboard']);
  });

  it('should treat an empty children array as a plain item', async () => {
    await render({ item: { ...leaf, children: [] } });
    getButton().click();

    expect(getButton().hasAttribute('aria-expanded')).toBe(false);
    expect(selectedIds).toEqual(['dashboard']);
  });

  it('should toggle the sub-navigation without selecting the parent', async () => {
    await render({ item: parent });
    expect(getButton().getAttribute('aria-expanded')).toBe('false');
    expect(getSubitems()).toHaveLength(0);

    await clickParent();
    expect(getButton().getAttribute('aria-expanded')).toBe('true');
    expect(getSubitems().map((button) => button.textContent?.trim())).toEqual(['Signals', 'RxJS']);

    await clickParent();
    expect(getButton().getAttribute('aria-expanded')).toBe('false');
    expect(getSubitems()).toHaveLength(0);
    expect(selectedIds).toEqual([]);
  });

  it('should emit the id of the selected sub-item', async () => {
    await render({ item: parent });
    await clickParent();
    getSubitems()[1].click();

    expect(selectedIds).toEqual(['rxjs']);
  });

  it('should open and mark the active sub-item', async () => {
    await render({ item: parent, activeChildId: 'signals' });

    expect(getButton().getAttribute('aria-expanded')).toBe('true');
    expect(getButton().classList).toContain('sidebarNavItem--hasActiveChild');
    expect(getSubitems().map((button) => button.getAttribute('aria-current'))).toEqual([
      'page',
      null,
    ]);
  });

  it('should stay open when the active page moves to another item', async () => {
    await render({ item: parent, activeChildId: 'signals' });
    await render({ activeChildId: 'dashboard' });

    expect(getButton().getAttribute('aria-expanded')).toBe('true');
    expect(getButton().classList).not.toContain('sidebarNavItem--hasActiveChild');
  });

  it('should use focusable native buttons for keyboard activation', async () => {
    await render({ item: parent, activeChildId: 'signals' });

    for (const button of [getButton(), ...getSubitems()]) {
      expect(button.tagName).toBe('BUTTON');
      expect(button.type).toBe('button');
      expect(button.tabIndex).toBe(0);
    }
  });
});
