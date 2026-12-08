import { TASK_STATUSES, type Task } from './tasks';

export const SORT_COLUMNS = [
  { key: 'title', label: 'Task' },
  { key: 'status', label: 'Status' },
  { key: 'createdAt', label: 'Created At' },
] as const;

export type SortColumn = (typeof SORT_COLUMNS)[number]['key'];
export type SortOrder = 'asc' | 'desc';

export function readListOptions(params: URLSearchParams) {
  const sort = SORT_COLUMNS.find(
    column => column.key === params.get('sort'),
  )?.key;
  const order: SortOrder = params.get('order') === 'desc' ? 'desc' : 'asc';

  return {
    query: params.get('q')?.trim() ?? '',
    sort: sort ?? 'createdAt',
    order,
  } satisfies { query: string; sort: SortColumn; order: SortOrder };
}

export function visibleTasks(
  tasks: Task[],
  { query, sort, order }: ReturnType<typeof readListOptions>,
) {
  const search = query.toLowerCase();
  const direction = order === 'asc' ? 1 : -1;
  const compare: Record<SortColumn, (a: Task, b: Task) => number> = {
    title: (a, b) => a.title.localeCompare(b.title),
    status: (a, b) =>
      TASK_STATUSES.indexOf(a.status) - TASK_STATUSES.indexOf(b.status),
    createdAt: (a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt),
  };

  return tasks
    .filter(task => task.title.toLowerCase().includes(search))
    .sort((a, b) => compare[sort](a, b) * direction);
}
