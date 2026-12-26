import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button, ButtonSize, ButtonType, ButtonVariant } from './button';

@Component({
  imports: [Button],
  template: `
    <app-button (pressed)="onPressed()">
      <span button-trailing>trailing</span>
      Save
      <span button-leading>leading</span>
    </app-button>
  `,
})
class ProjectionHost {
  public readonly pressedCount = signal(0);

  protected onPressed(): void {
    this.pressedCount.update((count) => count + 1);
  }
}

@Component({
  imports: [Button],
  template: `<app-button disabled fullWidth>Save</app-button>`,
})
class StaticAttributesHost {}

@Component({
  imports: [Button],
  template: `
    <form (submit)="onSubmit($event)">
      <app-button [type]="type()">Send</app-button>
    </form>
  `,
})
class FormHost {
  public readonly type = signal<ButtonType>('button');
  public readonly submitCount = signal(0);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitCount.update((count) => count + 1);
  }
}

function getButton(fixture: ComponentFixture<unknown>): HTMLButtonElement {
  const button = (fixture.nativeElement as HTMLElement).querySelector('button');
  if (!button) {
    throw new Error('Native button was not rendered');
  }
  return button;
}

function getClasses(element: Element): string[] {
  return Array.from(element.classList).sort();
}

describe('Button', () => {
  let fixture: ComponentFixture<Button>;
  let button: HTMLButtonElement;
  let pressedCount: number;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Button);
    pressedCount = 0;
    fixture.componentInstance.pressed.subscribe(() => pressedCount++);
    await fixture.whenStable();
    button = getButton(fixture);
  });

  it('should render an enabled primary medium button by default', () => {
    expect(getClasses(button)).toEqual(['appButton', 'appButton--primary', 'appButton--md'].sort());
    expect(button.getAttribute('type')).toBe('button');
    expect(button.disabled).toBe(false);
    expect(button.getAttribute('aria-busy')).toBe('false');
    expect(button.querySelector('.appButton__spinner')).toBeNull();
    expect(button.classList).not.toContain('appButton--fullWidth');
  });

  it.each<ButtonVariant>(['primary', 'secondary', 'success', 'danger', 'ghost'])(
    'should apply only the %s variant class',
    async (variant) => {
      fixture.componentRef.setInput('variant', variant);
      await fixture.whenStable();
      expect(getClasses(button)).toEqual(
        ['appButton', `appButton--${variant}`, 'appButton--md'].sort(),
      );
    },
  );

  it.each<ButtonSize>(['sm', 'md', 'lg'])('should apply only the %s size class', async (size) => {
    fixture.componentRef.setInput('size', size);
    await fixture.whenStable();
    expect(getClasses(button)).toEqual(
      ['appButton', 'appButton--primary', `appButton--${size}`].sort(),
    );
  });

  it.each<ButtonType>(['button', 'submit', 'reset'])(
    'should set the native type to %s',
    async (type) => {
      fixture.componentRef.setInput('type', type);
      await fixture.whenStable();
      expect(button.type).toBe(type);
    },
  );

  it('should add the full width modifier', async () => {
    fixture.componentRef.setInput('fullWidth', true);
    await fixture.whenStable();
    expect(button.classList).toContain('appButton--fullWidth');
  });

  it('should emit pressed once per click', () => {
    button.click();
    expect(pressedCount).toBe(1);
  });

  it('should not emit pressed when disabled', async () => {
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    button.click();
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('false');
    expect(pressedCount).toBe(0);
  });

  it('should show a hidden-from-AT spinner and block clicks while loading', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();
    button.click();
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.querySelector('.appButton__spinner')?.getAttribute('aria-hidden')).toBe('true');
    expect(pressedCount).toBe(0);
  });

  it('should become clickable again after loading ends', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();
    fixture.componentRef.setInput('loading', false);
    await fixture.whenStable();
    button.click();
    expect(button.querySelector('.appButton__spinner')).toBeNull();
    expect(pressedCount).toBe(1);
  });

  it('should project icons around the label and emit to the parent', async () => {
    const hostFixture = TestBed.createComponent(ProjectionHost);
    await hostFixture.whenStable();
    const projected = getButton(hostFixture);

    expect(Array.from(projected.children, (child) => child.textContent?.trim())).toEqual([
      'leading',
      'Save',
      'trailing',
    ]);
    projected.click();
    expect(hostFixture.componentInstance.pressedCount()).toBe(1);
  });

  it('should accept boolean inputs as plain attributes', async () => {
    const hostFixture = TestBed.createComponent(StaticAttributesHost);
    await hostFixture.whenStable();
    expect(getButton(hostFixture).disabled).toBe(true);
    expect(
      (hostFixture.nativeElement as HTMLElement).querySelector('.appButton--fullWidth'),
    ).not.toBeNull();
  });

  it('should submit a parent form only when type is submit', async () => {
    const hostFixture = TestBed.createComponent(FormHost);
    document.body.appendChild(hostFixture.nativeElement as HTMLElement);
    await hostFixture.whenStable();

    getButton(hostFixture).click();
    expect(hostFixture.componentInstance.submitCount()).toBe(0);

    hostFixture.componentInstance.type.set('submit');
    await hostFixture.whenStable();
    getButton(hostFixture).click();
    expect(hostFixture.componentInstance.submitCount()).toBe(1);
  });
});
