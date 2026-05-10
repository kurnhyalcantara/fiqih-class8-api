import { z } from 'zod';

export const registerStudentSchema = z.object({
  name: z.string().min(1, 'Nama wajib diisi'),
  mobile: z.string().min(1, 'No. HP wajib diisi'),
  password: z.string().min(4, 'Password minimal 4 karakter'),
  type: z.string().optional(),
});

export const loginStudentSchema = z.object({
  mobile: z.string().min(1, 'No. HP wajib diisi'),
  password: z.string().min(1, 'Password wajib diisi'),
});

export const registerAdminSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  name: z.string().optional(),
  mobile: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  password: z.string().min(4, 'Password must be at least 4 characters'),
  rePassword: z.string().min(1, 'Confirm password is required'),
});

export const loginAdminSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});
