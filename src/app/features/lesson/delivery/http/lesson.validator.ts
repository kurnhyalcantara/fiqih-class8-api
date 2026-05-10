import { z } from 'zod';

export const createLessonSchema = z.object({
  materi: z.array(z.record(z.unknown())).min(1),
});
