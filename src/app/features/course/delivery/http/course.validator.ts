import { z } from 'zod';

export const createCourseSchema = z.object({
  title: z.string().min(1),
  banner: z.object({ url: z.string() }),
  kelas: z.string().min(1),
  semester: z.string().min(1),
  jumlahPertemuan: z.number().positive(),
  category: z.array(z.string()),
  alokasiWaktu: z.number().positive(),
  indikatorPencapaianKompetensi: z.array(z.string()),
  metode: z.array(z.string()),
  description: z.string().min(1),
  token: z.string().min(1),
});

export const updateCourseSchema = createCourseSchema.omit({ token: true });

export const reviewCourseSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(3, 'Komentar anda terlalu pendek'),
});
