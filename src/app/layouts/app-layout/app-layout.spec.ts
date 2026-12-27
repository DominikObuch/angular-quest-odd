import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppLayout } from './app-layout';

@Component({
  imports: [AppLayout],
  template: `<app-layout><p class="projected">Page</p></app-layout>`,
})
class Host {}

describe('AppLayout', () => {
  let fixture: ComponentFixture<Host>;
  let element: HTMLElement;

  function getThemeButton(): HTMLButtonElement {
    return element.querySelector('app-header-actions button') as HTMLButtonElement;
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    delete document.documentElement.dataset['theme'];
  });

  it('should compose one header, sidebar, main and footer', () => {
    for (const selector of ['app-header', 'app-sidebar', 'main', 'app-footer']) {
      expect(element.querySelectorAll(selector)).toHaveLength(1);
    }
  });

  it('should project the page into main', () => {
    expect(element.querySelector('main .projected')?.textContent).toBe('Page');
  });

  it('should start with the dark theme', () => {
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(getThemeButton().getAttribute('aria-label')).toBe('Switch to light theme');
  });

  it('should toggle the theme from the header', async () => {
    getThemeButton().click();
    await fixture.whenStable();
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(getThemeButton().getAttribute('aria-label')).toBe('Switch to dark theme');

    getThemeButton().click();
    await fixture.whenStable();
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });
});
