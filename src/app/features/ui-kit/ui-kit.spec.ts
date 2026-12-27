import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiKit } from './ui-kit';

describe('UiKit', () => {
  let fixture: ComponentFixture<UiKit>;
  let element: HTMLElement;

  function findButton(label: string): HTMLButtonElement {
    const button = Array.from(element.querySelectorAll('button')).find(
      (candidate) => candidate.textContent?.trim() === label,
    );
    if (!button) {
      throw new Error(`Button "${label}" was not rendered`);
    }
    return button;
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(UiKit);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show examples of the reusable components', () => {
    for (const selector of [
      'app-button',
      'app-header-brand',
      'app-header-search',
      'app-header-user-profile',
      'app-sidebar-nav-item',
      'app-sidebar-motivational-card',
    ]) {
      expect(element.querySelector(selector), selector).not.toBeNull();
    }
  });

  it('should have one h1 and name every section', () => {
    expect(element.querySelectorAll('h1')).toHaveLength(1);
    for (const section of Array.from(element.querySelectorAll('.uiKit__section'))) {
      const headingId = section.getAttribute('aria-labelledby');
      expect(section.querySelector('h2')?.id).toBe(headingId);
    }
  });

  it('should count presses of enabled buttons only', async () => {
    findButton('primary').click();
    findButton('Size lg').click();
    findButton('Disabled').click();
    findButton('Loading').click();
    await fixture.whenStable();

    expect(element.querySelector('[aria-live]')?.textContent).toBe('Pressed: 2');
  });

  it('should move the active state inside the nested navigation', async () => {
    findButton('Fundamentals').click();
    await fixture.whenStable();

    expect(element.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe(
      'Fundamentals',
    );
  });
});
