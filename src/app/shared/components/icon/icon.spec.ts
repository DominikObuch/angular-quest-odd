import { TestBed } from '@angular/core/testing';
import { Icon } from './icon';

describe('Icon', () => {
  it('should load the SVG file by name and stay hidden from assistive technologies', async () => {
    const fixture = TestBed.createComponent(Icon);
    fixture.componentRef.setInput('name', 'search');
    await fixture.whenStable();
    const icon = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.icon');

    expect(icon?.style.getPropertyValue('mask-image')).toContain('assets/icons/search.svg');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
  });
});
