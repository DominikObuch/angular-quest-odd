import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;
  let element: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  function getButton(selector: string): HTMLButtonElement {
    return element.querySelector(`${selector} button`) as HTMLButtonElement;
  }

  it('should compose all header parts inside a semantic header', () => {
    const header = element.querySelector('header');
    expect(header?.querySelector('app-header-brand')).not.toBeNull();
    expect(header?.querySelector('app-header-search')).not.toBeNull();
    expect(header?.querySelector('app-header-actions')).not.toBeNull();
    expect(header?.querySelector('app-header-user-profile')).not.toBeNull();
  });

  it('should show the mock user and dark theme by default', () => {
    expect(element.querySelector('app-header-user-profile')?.textContent).toContain('Alex Carter');
    expect(getButton('app-header-actions').getAttribute('aria-label')).toBe(
      'Switch to light theme',
    );
  });

  it('should pass the user and theme to its children', async () => {
    fixture.componentRef.setInput('user', { displayName: 'John Doe', role: 'Learner' });
    fixture.componentRef.setInput('darkTheme', false);
    await fixture.whenStable();

    expect(element.querySelector('app-header-user-profile')?.textContent).toContain('John Doe');
    expect(getButton('app-header-actions').getAttribute('aria-label')).toBe('Switch to dark theme');
  });

  it('should forward each child event to its own output', () => {
    const events: string[] = [];
    fixture.componentInstance.themeToggle.subscribe(() => events.push('theme'));
    fixture.componentInstance.profileMenuToggle.subscribe(() => events.push('profile'));

    getButton('app-header-actions').click();
    expect(events).toEqual(['theme']);

    getButton('app-header-user-profile').click();
    expect(events).toEqual(['theme', 'profile']);
  });
});
