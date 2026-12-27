import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderUser } from '../../../../core/models/header-user.model';
import { HeaderUserProfile } from './header-user-profile';

describe('HeaderUserProfile', () => {
  let fixture: ComponentFixture<HeaderUserProfile>;
  let element: HTMLElement;
  let toggleCount: number;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HeaderUserProfile);
    toggleCount = 0;
    fixture.componentInstance.profileMenuToggle.subscribe(() => toggleCount++);
    element = fixture.nativeElement as HTMLElement;
    await setUser({ displayName: 'Alex Carter', role: 'Frontend Developer' });
  });

  async function setUser(user: HeaderUser): Promise<void> {
    fixture.componentRef.setInput('user', user);
    await fixture.whenStable();
  }

  function getText(selector: string): string | undefined {
    return element.querySelector(selector)?.textContent?.trim();
  }

  function getImage(): HTMLImageElement | null {
    return element.querySelector('img');
  }

  it('should render the user name and role', () => {
    expect(getText('.headerUserProfile__name')).toBe('Alex Carter');
    expect(getText('.headerUserProfile__role')).toBe('Frontend Developer');
  });

  it('should render a native button that names the user', () => {
    const button = element.querySelector('button');
    expect(button?.type).toBe('button');
    expect(button?.getAttribute('aria-label')).toBe('Open profile menu for Alex Carter');
  });

  it('should render initials when there is no avatar', () => {
    expect(getImage()).toBeNull();
    expect(getText('.headerUserProfile__avatar--initials')).toBe('AC');
  });

  it.each([
    ['Alex', 'A'],
    ['anna maria nowak', 'AN'],
    ['  Alex   Carter  ', 'AC'],
    ['', '?'],
  ])('should turn the name "%s" into the initials "%s"', async (displayName, initials) => {
    await setUser({ displayName, role: 'Student' });
    expect(getText('.headerUserProfile__avatar--initials')).toBe(initials);
  });

  it('should render the avatar instead of initials when a URL is given', async () => {
    await setUser({ displayName: 'Alex Carter', role: 'Mentor', avatarUrl: 'assets/alex.png' });
    expect(getImage()?.getAttribute('src')).toBe('assets/alex.png');
    expect(getImage()?.getAttribute('alt')).toBe('');
    expect(element.querySelector('.headerUserProfile__avatar--initials')).toBeNull();
  });

  it('should fall back to initials when the avatar fails, and retry for a new URL', async () => {
    await setUser({ displayName: 'Alex Carter', role: 'Mentor', avatarUrl: 'assets/broken.png' });
    getImage()?.dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(getImage()).toBeNull();
    expect(getText('.headerUserProfile__avatar--initials')).toBe('AC');

    await setUser({ displayName: 'Alex Carter', role: 'Mentor', avatarUrl: 'assets/alex.png' });
    expect(getImage()?.getAttribute('src')).toBe('assets/alex.png');
  });

  it('should emit profileMenuToggle once per click', () => {
    expect(toggleCount).toBe(0);
    element.querySelector('button')?.click();
    expect(toggleCount).toBe(1);
  });
});
