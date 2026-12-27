import { Component, input, output } from '@angular/core';
import { HeaderUser } from '../../../core/models/header-user.model';
import { HEADER_USER_MOCK } from '../../mocks/header-user.mock';
import { HeaderActions } from './header-actions/header-actions';
import { HeaderBrand } from './header-brand/header-brand';
import { HeaderSearch } from './header-search/header-search';
import { HeaderUserProfile } from './header-user-profile/header-user-profile';

@Component({
  imports: [HeaderActions, HeaderBrand, HeaderSearch, HeaderUserProfile],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  public readonly user = input<HeaderUser>(HEADER_USER_MOCK);
  public readonly darkTheme = input(true);

  public readonly themeToggle = output<void>();
  public readonly profileMenuToggle = output<void>();
}
