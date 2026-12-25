import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderSearch } from './header-search';

describe('HeaderSearch', () => {
  let fixture: ComponentFixture<HeaderSearch>;
  let element: HTMLElement;
  let searchInput: HTMLInputElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HeaderSearch);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
    searchInput = element.querySelector('input') as HTMLInputElement;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render an empty search field with the default placeholder', () => {
    expect(searchInput.type).toBe('search');
    expect(searchInput.value).toBe('');
    expect(searchInput.placeholder).toBe('Search courses, lessons, or topics...');
  });

  it('should bind custom query and placeholder', async () => {
    fixture.componentRef.setInput('query', 'signals');
    fixture.componentRef.setInput('placeholder', 'Search users...');
    await fixture.whenStable();

    expect(searchInput.value).toBe('signals');
    expect(searchInput.placeholder).toBe('Search users...');
  });

  it('should clear the field when the query is reset', async () => {
    fixture.componentRef.setInput('query', 'signals');
    await fixture.whenStable();
    fixture.componentRef.setInput('query', '');
    await fixture.whenStable();

    expect(searchInput.value).toBe('');
  });

  it('should label the field and hide the icon from assistive technologies', () => {
    expect(searchInput.labels?.length).toBe(1);
    expect(searchInput.labels?.[0].textContent?.trim()).toBe('Search');
    expect(element.querySelector('app-icon .icon')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('should stay presentational when the user types and presses Enter', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const xhrSpy = vi.spyOn(XMLHttpRequest.prototype, 'open');

    searchInput.value = 'rxjs';
    searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();

    expect(element.querySelector('form')).toBeNull();
    expect(fixture.componentInstance.query()).toBe('');
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(xhrSpy).not.toHaveBeenCalled();
  });
});
