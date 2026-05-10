import { z } from 'zod';

export const createTaskSchema = z.object({
  submission: z.array(z.record(z.unknown())),
});

export const submitTaskSchema = z.object({
  answer: z.string().min(1, 'Invalid Answer'),
});
