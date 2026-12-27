import { NavItem } from '../../core/models/nav-item.model';

export interface PreviewCard {
  id: string;
  title: string;
  description: string;
  meta: string;
}

export const COURSES_MOCK: PreviewCard[] = [
  {
    id: 'fundamentals',
    title: 'Angular Fundamentals',
    description: 'Standalone components, templates and data binding.',
    meta: '12 lessons · Beginner',
  },
  {
    id: 'signals',
    title: 'Signals in Practice',
    description: 'Reactive state with signal, computed and effect.',
    meta: '8 lessons · Intermediate',
  },
  {
    id: 'rxjs',
    title: 'RxJS for Angular',
    description: 'Streams, operators and safe subscriptions.',
    meta: '10 lessons · Advanced',
  },
];

export const COMMUNITY_TASKS_MOCK: PreviewCard[] = [
  {
    id: 'typeahead',
    title: 'Build a typeahead search',
    description: 'Debounce the input and cancel outdated requests.',
    meta: 'By Maria K. · Medium',
  },
  {
    id: 'todo-signals',
    title: 'Todo list with signals',
    description: 'Filter and count tasks without a single subscription.',
    meta: 'By Jan P. · Easy',
  },
];

export const NAV_ITEM_MOCK: NavItem = { id: 'quizzes', label: 'Quizzes', icon: 'quizzes' };

export const NESTED_NAV_ITEM_MOCK: NavItem = {
  id: 'courses',
  label: 'Angular Courses',
  icon: 'topics',
  children: [
    { id: 'fundamentals', label: 'Fundamentals' },
    { id: 'components', label: 'Components & Templates' },
    { id: 'advanced-patterns', label: 'Advanced Angular Patterns' },
  ],
};
