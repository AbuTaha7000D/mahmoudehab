import { NavigationItem } from '@/types';

export const sectionRailData: NavigationItem[] = [
  { label: 'HOME', href: '#system' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'LEADERSHIP', href: '#leadership' },
  { label: 'CONTACT', href: '#contact' },
];

export const navigationData: NavigationItem[] = sectionRailData.filter(
  (item) => item.href !== '#system'
);
