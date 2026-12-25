import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  let fixture: ComponentFixture<Sidebar>;
  let element: HTMLElement;

  function getNavButtons(): HTMLButtonElement[] {
    return Array.from(element.querySelectorAll<HTMLButtonElement>('nav button'));
  }

  function getActiveLabels(): (string | undefined)[] {
    return getNavButtons()
      .filter((button) => button.getAttribute('aria-current') === 'page')
      .map((button) => button.textContent?.trim());
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(Sidebar);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should compose the navigation and the motivational card', () => {
    expect(element.querySelector('aside app-sidebar-nav')).not.toBeNull();
    expect(element.querySelector('aside app-sidebar-motivational-card')).not.toBeNull();
  });

  it('should render all application sections', () => {
    expect(getNavButtons().map((button) => button.textContent?.trim())).toEqual([
      'Dashboard',
      'Topics',
      'Quizzes',
      'Practice Lab',
      'Tasks',
      'Community',
      'Profile',
      'Admin / Moderation',
    ]);
  });

  it('should make Dashboard active by default', () => {
    expect(getActiveLabels()).toEqual(['Dashboard']);
  });

  it('should move the active state to the selected item', async () => {
    getNavButtons()[2].click();
    await fixture.whenStable();

    expect(getActiveLabels()).toEqual(['Quizzes']);
  });
});
