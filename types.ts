export type TaskStatus = 'active' | 'completed' | 'archived';

// We use string now to support custom user categories
export type CategoryId = string;

export interface Category {
  id: CategoryId;
  label: string;
  color: string; // Tailwind text color class
  bgColor: string; // Tailwind bg color class
  borderColor: string; // Tailwind border color class
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  date?: string; // ISO Date string YYYY-MM-DD
  categoryId: CategoryId;
  status: TaskStatus;
  createdAt: number;
}

export interface AIParseResult {
  title: string;
  categoryId: CategoryId;
  date?: string;
  description?: string;
}
