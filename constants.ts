import { Category } from './types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'work',
    label: 'Work',
    color: 'text-sky-700',
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-200'
  },
  {
    id: 'personal',
    label: 'Personal',
    color: 'text-rose-700',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200'
  },
  {
    id: 'wellness',
    label: 'Wellness',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200'
  },
  {
    id: 'finance',
    label: 'Finance',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200'
  },
  {
    id: 'creative',
    label: 'Creative',
    color: 'text-violet-700',
    bgColor: 'bg-violet-50',
    borderColor: 'border-violet-200'
  },
  {
    id: 'home',
    label: 'Home',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200'
  },
];

export const COLOR_OPTIONS = [
  { label: 'Blue', color: 'text-sky-700', bgColor: 'bg-sky-50', borderColor: 'border-sky-200' },
  { label: 'Rose', color: 'text-rose-700', bgColor: 'bg-rose-50', borderColor: 'border-rose-200' },
  { label: 'Emerald', color: 'text-emerald-700', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200' },
  { label: 'Amber', color: 'text-amber-700', bgColor: 'bg-amber-50', borderColor: 'border-amber-200' },
  { label: 'Violet', color: 'text-violet-700', bgColor: 'bg-violet-50', borderColor: 'border-violet-200' },
  { label: 'Orange', color: 'text-orange-700', bgColor: 'bg-orange-50', borderColor: 'border-orange-200' },
  { label: 'Stone', color: 'text-stone-700', bgColor: 'bg-stone-100', borderColor: 'border-stone-200' },
  { label: 'Slate', color: 'text-slate-700', bgColor: 'bg-slate-100', borderColor: 'border-slate-200' },
];
