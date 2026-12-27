import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderActions } from './header-actions';

describe('HeaderActions', () => {
  let fixture: ComponentFixture<HeaderActions>;
  let element: HTMLElement;
  let button: HTMLButtonElement;
  let toggleCount: number;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HeaderActions);
    toggleCount = 0;
    fixture.componentInstance.themeToggle.subscribe(() => toggleCount++);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
    button = element.querySelector('button') as HTMLButtonElement;
  });

  function getIconMask(): string | undefined {
    return element.querySelector<HTMLElement>('.icon')?.style.getPropertyValue('mask-image');
  }

  it('should render only the theme button, without a notification bell', () => {
    expect(element.querySelectorAll('button').length).toBe(1);
    expect(button.type).toBe('button');
  });

  it('should assume the dark theme by default', () => {
    expect(button.getAttribute('aria-label')).toBe('Switch to light theme');
  });

  it('should update the label but keep the moon icon in the light theme', async () => {
    fixture.componentRef.setInput('darkTheme', false);
    await fixture.whenStable();

    expect(button.getAttribute('aria-label')).toBe('Switch to dark theme');
    expect(getIconMask()).toContain('assets/icons/moon.svg');
  });

  it('should be focusable and use the class that defines the focus ring', () => {
    document.body.appendChild(element);
    button.focus();

    expect(document.activeElement).toBe(button);
    expect(button.classList).toContain('headerActions__button');
  });

  it('should emit themeToggle once per click', () => {
    expect(toggleCount).toBe(0);
    button.click();
    expect(toggleCount).toBe(1);
    button.click();
    expect(toggleCount).toBe(2);
  });

  it('should leave the theme state to the parent', async () => {
    button.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.darkTheme()).toBe(true);
    expect(button.getAttribute('aria-label')).toBe('Switch to light theme');
  });
});
