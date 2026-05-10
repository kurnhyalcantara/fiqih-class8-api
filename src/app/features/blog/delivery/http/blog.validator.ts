import { z } from 'zod';

export const createBlogSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  images: z.object({ url: z.string() }),
  category: z.string().min(1),
});
