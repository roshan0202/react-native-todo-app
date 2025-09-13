import {Task} from '../types';

/**
 * Combined comparator:
 * 1) Overdue first (incomplete tasks past due time)
 * 2) Earlier due dates first
 * 3) Higher priority first: High > Medium > Low
 * 4) Recently updated last (stable order otherwise)
 */
const priorityScore = (p: string) => (p === 'High' ? 3 : p === 'Medium' ? 2 : 1);

export function sortTasks(a: Task, b: Task) {
  const now = Date.now();
  const aDue = new Date(a.dueAt).getTime();
  const bDue = new Date(b.dueAt).getTime();

  const aOverdue = !a.completed && aDue < now;
  const bOverdue = !b.completed && bDue < now;
  if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;

  if (aDue !== bDue) return aDue - bDue;

  const pDiff = priorityScore(b.priority) - priorityScore(a.priority);
  if (pDiff !== 0) return pDiff;

  return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
}
