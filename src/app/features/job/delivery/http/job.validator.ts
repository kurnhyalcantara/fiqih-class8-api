import { z } from 'zod';

export const createJobSchema = z.object({
  title: z.string().min(1),
  designation: z.string().min(1),
  company: z.string().min(1),
  salaryFrom: z.string().min(1),
  salaryTo: z.string().optional(),
  dateFrom: z.string().min(1),
  dateTo: z.string().optional(),
});
