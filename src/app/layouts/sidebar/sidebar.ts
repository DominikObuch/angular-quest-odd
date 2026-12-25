import { Component, signal } from '@angular/core';
import { NavItem } from '../../core/models/nav-item.model';
import { SidebarMotivationalCard } from './sidebar-motivational-card/sidebar-motivational-card';
import { SidebarNav } from './sidebar-nav/sidebar-nav';

@Component({
  imports: [SidebarMotivationalCard, SidebarNav],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'topics', label: 'Topics', icon: 'topics' },
    { id: 'quizzes', label: 'Quizzes', icon: 'quizzes' },
    { id: 'practice-lab', label: 'Practice Lab', icon: 'practice' },
    { id: 'tasks', label: 'Tasks', icon: 'tasks' },
    { id: 'community', label: 'Community', icon: 'community' },
    { id: 'profile', label: 'Profile', icon: 'profile' },
    { id: 'admin', label: 'Admin / Moderation', icon: 'admin' },
  ];
  protected readonly activeNavItem = signal('dashboard');
}
