import { API_URL } from 'astro:env/server';
import { z } from 'zod';
import { taskSchema, type TaskInput } from './tasks';

const baseUrl = API_URL.replace(/\/+$/, '');
const taskListSchema = z.array(taskSchema);
const saveResultSchema = z.object({
  success: z.literal(true),
  task: taskSchema,
});
const deleteResultSchema = z.object({ success: z.literal(true) });
const apiErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
});

export class TaskApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T extends z.ZodType>(
  path: string,
  schema: T,
  method = 'GET',
  input?: TaskInput,
): Promise<z.output<T>> {
  let response: Response;
  const signal = AbortSignal.timeout(5000);

  try {
    response = await fetch(`${baseUrl}${path}`, {
      method,
      signal,
      ...(input && {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      }),
    });
  } catch {
    throw new TaskApiError(
      503,
      'The task API is unavailable. Try again later.',
    );
  }

  const body: unknown = await response.json().catch(() => undefined);
  const apiError = apiErrorSchema.safeParse(body);

  if (response.status === 404) {
    throw new TaskApiError(404, 'Task not found.');
  }

  if (signal.aborted || response.status >= 500) {
    throw new TaskApiError(
      503,
      'The task API is unavailable. Try again later.',
    );
  }

  if (!response.ok || apiError.success) {
    throw new TaskApiError(
      400,
      apiError.data?.message ?? 'The task API rejected the request.',
    );
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    throw new TaskApiError(
      502,
      'The task API returned an unexpected response.',
    );
  }

  return result.data;
}

export const getTasks = () => request('/tasks', taskListSchema);
export const getTask = (id: number) => request(`/tasks/${id}`, taskSchema);
export const createTask = (input: TaskInput) =>
  request('/tasks', saveResultSchema, 'POST', input);
export const updateTask = (id: number, input: TaskInput) =>
  request(`/tasks/${id}`, saveResultSchema, 'PUT', input);
export const deleteTask = (id: number) =>
  request(`/tasks/${id}`, deleteResultSchema, 'DELETE');
