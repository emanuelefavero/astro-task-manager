import { getTask, TaskApiError } from './task-api';

export async function loadTask(id: string | undefined) {
  const taskId = Number(id);

  if (!id || !/^\d+$/.test(id) || !Number.isSafeInteger(taskId) || taskId < 1) {
    return { task: null, status: 404, error: 'Task not found.' };
  }

  try {
    return { task: await getTask(taskId), status: 200, error: null };
  } catch (error) {
    if (!(error instanceof TaskApiError)) throw error;
    return { task: null, status: error.status, error: error.message };
  }
}
