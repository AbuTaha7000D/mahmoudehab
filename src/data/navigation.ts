import { NavigationItem } from '@/types';

export const sectionRailData: NavigationItem[] = [
  { label: 'HOME', href: '#system' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'LEADERSHIP', href: '#leadership' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'CONTACT', href: '#contact' },
];

export const navigationData: NavigationItem[] = sectionRailData.filter(
  (item) => item.href !== '#system'
);

