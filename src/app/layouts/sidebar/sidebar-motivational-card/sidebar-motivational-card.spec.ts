import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarMotivationalCard } from './sidebar-motivational-card';

describe('SidebarMotivationalCard', () => {
  let fixture: ComponentFixture<SidebarMotivationalCard>;
  let element: HTMLElement;
  let actionCount: number;

  function getTexts(): (string | undefined)[] {
    return ['h2', 'p', 'button'].map((selector) =>
      element.querySelector(selector)?.textContent?.trim(),
    );
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(SidebarMotivationalCard);
    actionCount = 0;
    fixture.componentInstance.action.subscribe(() => actionCount++);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render the default content without emitting an action', () => {
    expect(getTexts()).toEqual([
      'Master Angular',
      'Keep going and complete the next lesson!',
      'Continue learning',
    ]);
    expect(actionCount).toBe(0);
  });

  it('should render custom content', async () => {
    fixture.componentRef.setInput('title', 'Signals');
    fixture.componentRef.setInput('text', 'One lesson left');
    fixture.componentRef.setInput('buttonLabel', 'Resume');
    await fixture.whenStable();

    expect(getTexts()).toEqual(['Signals', 'One lesson left', 'Resume']);
  });

  it('should emit one action per click and call no backend', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const xhrSpy = vi.spyOn(XMLHttpRequest.prototype, 'open');
    element.querySelector('button')?.click();

    expect(actionCount).toBe(1);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(xhrSpy).not.toHaveBeenCalled();
  });

  it('should not emit when the text is clicked', () => {
    element.querySelector('p')?.click();

    expect(actionCount).toBe(0);
  });
});
