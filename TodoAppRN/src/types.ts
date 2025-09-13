export type Priority = 'Low' | 'Medium' | 'High';

export type Task = {
  id: string;
  title: string;
  description?: string;
  dueAt: string; // ISO string
  priority: Priority;
  completed: boolean;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};
