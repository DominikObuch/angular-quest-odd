import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderBrand } from './header-brand';

describe('HeaderBrand', () => {
  let fixture: ComponentFixture<HeaderBrand>;
  let element: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HeaderBrand);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  function getText(selector: string): string | undefined {
    return element.querySelector(selector)?.textContent?.trim();
  }

  it('should render the default name and Angular logo', () => {
    expect(getText('.headerBrand__name')).toBe('Angular Quest');
    expect(element.querySelector('.headerBrand__logo')?.getAttribute('src')).toBe(
      'assets/angular-logo.svg',
    );
  });

  it('should keep the logo decorative so only the text names the brand', () => {
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('');
    expect(element.textContent?.trim()).toBe('Angular Quest');
  });

  it('should not render the tagline element by default', () => {
    expect(element.querySelector('.headerBrand__tagline')).toBeNull();
  });

  it('should render custom name, logo and tagline', async () => {
    fixture.componentRef.setInput('name', 'Angular Learn');
    fixture.componentRef.setInput('logoUrl', 'assets/custom.svg');
    fixture.componentRef.setInput('tagline', 'Build Better Web Apps');
    await fixture.whenStable();

    expect(getText('.headerBrand__name')).toBe('Angular Learn');
    expect(getText('.headerBrand__tagline')).toBe('Build Better Web Apps');
    expect(element.querySelector('img')?.getAttribute('src')).toBe('assets/custom.svg');
  });

  it('should remove the tagline element when the tagline is cleared', async () => {
    fixture.componentRef.setInput('tagline', 'Learning platform');
    await fixture.whenStable();
    expect(getText('.headerBrand__tagline')).toBe('Learning platform');

    fixture.componentRef.setInput('tagline', '');
    await fixture.whenStable();
    expect(element.querySelector('.headerBrand__tagline')).toBeNull();
  });
});
