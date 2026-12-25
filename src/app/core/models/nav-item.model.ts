import { IconName } from '../../shared/components/icon/icon';

export interface NavSubItem {
  id: string;
  label: string;
}

export interface NavItem extends NavSubItem {
  icon: IconName;
  children?: NavSubItem[];
}
