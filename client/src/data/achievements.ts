export type Achievement = {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
  icon: 'years' | 'projects' | 'api' | 'delivered' | 'code' | 'clients';
};

// Numbers supplied by Shreyansi. These describe hands-on delivery across product teams —
// they are not GitHub repository counts and not certifications or test scores.
export const achievements: Achievement[] = [
  {
    value: 5,
    suffix: '+',
    label: 'Years of experience',
    detail: 'Building web, mobile and desktop products since 2022.',
    icon: 'years',
  },
  {
    value: 10,
    suffix: '+',
    label: 'Professional projects',
    detail: 'Products contributed to across two product companies.',
    icon: 'projects',
  },
  {
    value: 50,
    suffix: '+',
    label: 'REST APIs delivered',
    detail: 'Designed and built across SaaS, commerce and AI products.',
    icon: 'api',
  },
  {
    value: 5,
    suffix: '+',
    label: 'Projects delivered',
    detail: 'Delivered as a core contributor, from build to release.',
    icon: 'delivered',
  },
  {
    value: 100,
    suffix: '+',
    label: 'LeetCode problems',
    detail: 'Ongoing practice with data structures and algorithms.',
    icon: 'code',
  },
  {
    value: 12,
    suffix: 'K+',
    label: 'Clients served',
    detail: 'Through products I contributed to — not a personal client count.',
    icon: 'clients',
  },
];
