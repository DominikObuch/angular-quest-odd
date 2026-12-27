import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header-brand',
  styleUrl: './header-brand.scss',
  templateUrl: './header-brand.html',
})
export class HeaderBrand {
  public readonly name = input('Angular Quest');
  public readonly logoUrl = input('assets/angular-logo.svg');
  public readonly tagline = input('');
}
