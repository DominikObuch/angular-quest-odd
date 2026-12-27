import { Component, computed, input, output, signal } from '@angular/core';
import { HeaderUser } from '../../../../core/models/header-user.model';
import { Icon } from '../../icon/icon';

@Component({
  imports: [Icon],
  selector: 'app-header-user-profile',
  styleUrl: './header-user-profile.scss',
  templateUrl: './header-user-profile.html',
})
export class HeaderUserProfile {
  public readonly user = input.required<HeaderUser>();

  public readonly profileMenuToggle = output<void>();

  private readonly failedAvatarUrl = signal<string | undefined>(undefined);

  protected readonly avatarUrl = computed(() => {
    const url = this.user().avatarUrl;
    return url === this.failedAvatarUrl() ? undefined : url;
  });

  protected readonly initials = computed(() => {
    const words = this.user().displayName.split(/\s+/).filter(Boolean);
    const outerWords = words.length > 1 ? [words[0], words[words.length - 1]] : words;
    return outerWords.map((word) => word.charAt(0).toUpperCase()).join('') || '?';
  });

  protected showInitials(): void {
    this.failedAvatarUrl.set(this.user().avatarUrl);
  }
}
