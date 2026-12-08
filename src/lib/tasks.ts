import { z } from 'zod';

export const TASK_STATUSES = ['To do', 'Doing', 'Done'] as const;
export const DEFAULT_STATUS = TASK_STATUSES[0];

const SYMBOLS = '!@#$%^&*()_=+[]{}|;:",<>?/`~\\';

const titleSchema = z
  .string()
  .trim()
  .min(1, 'Title cannot be empty')
  .refine(
    title => ![...title].some(char => SYMBOLS.includes(char)),
    'Title cannot contain special characters',
  );

const taskFields = {
  description: z.string(),
  status: z.enum(TASK_STATUSES, { error: 'Select a valid status' }),
};

export const taskInputSchema = z.object({
  title: titleSchema,
  ...taskFields,
});

export const taskSchema = z.object({
  id: z.int().positive(),
  title: z.string().min(1),
  ...taskFields,
  createdAt: z.iso.datetime(),
});

export type Task = z.infer<typeof taskSchema>;
export type TaskInput = z.infer<typeof taskInputSchema>;

export const taskPath = (id: Task['id']) => `/task/${id}`;
