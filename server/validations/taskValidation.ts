import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  priority: z.enum(['High', 'Medium', 'Low']),
  dueDate: z.string().datetime().or(z.date()).optional(),
  status: z.enum(['Pending', 'Completed']).default('Pending').optional(),
});

export const updateTaskSchema = createTaskSchema.partial();
