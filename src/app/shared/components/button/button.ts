import { booleanAttribute, Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  styleUrl: './button.scss',
  templateUrl: './button.html',
})
export class Button {
  public readonly variant = input<ButtonVariant>('primary');
  public readonly size = input<ButtonSize>('md');
  public readonly type = input<ButtonType>('button');
  public readonly fullWidth = input(false, { transform: booleanAttribute });
  public readonly disabled = input(false, { transform: booleanAttribute });
  public readonly loading = input(false, { transform: booleanAttribute });

  public readonly pressed = output<void>();

  protected readonly isBlocked = computed(() => this.disabled() || this.loading());
  protected readonly buttonClasses = computed(
    () => `appButton appButton--${this.variant()} appButton--${this.size()}`,
  );
}
