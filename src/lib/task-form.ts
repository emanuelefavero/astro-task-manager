import { z } from 'zod';
import { TaskApiError } from './task-api';
import {
  DEFAULT_STATUS,
  taskInputSchema,
  type Task,
  type TaskInput,
} from './tasks';

export interface TaskFormState {
  values: { title: string; description: string; status: string };
  errors?: { title?: string; description?: string; status?: string };
  error?: string;
}

export const emptyTaskForm: TaskFormState = {
  values: { title: '', description: '', status: DEFAULT_STATUS },
};

export async function submitTaskForm(
  request: Request,
  save: (input: TaskInput) => Promise<{ task: Task }>,
) {
  const data = await request.formData().catch(() => null);
  if (!data) {
    return {
      status: 400,
      form: { ...emptyTaskForm, error: 'Could not read the form submission.' },
    };
  }

  const input = {
    title: data.get('title'),
    description: data.get('description'),
    status: data.get('status'),
  };
  const values = {
    title: typeof input.title === 'string' ? input.title : '',
    description: typeof input.description === 'string' ? input.description : '',
    status: typeof input.status === 'string' ? input.status : '',
  };
  const result = taskInputSchema.safeParse(input);

  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);
    return {
      status: 400,
      form: {
        values,
        errors: {
          title: fieldErrors.title?.[0],
          description: fieldErrors.description?.[0],
          status: fieldErrors.status?.[0],
        },
      },
    };
  }

  try {
    const { task } = await save(result.data);
    return { task };
  } catch (error) {
    if (!(error instanceof TaskApiError)) throw error;
    return {
      status: error.status,
      form: { values, error: error.message },
    };
  }
}
