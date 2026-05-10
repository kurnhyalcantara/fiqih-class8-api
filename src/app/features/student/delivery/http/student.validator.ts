import { z } from 'zod';

export const updateStudentProfileSchema = z.object({
  namaLengkap: z.string().min(1, 'Nama lengkap wajib diisi'),
  namaPanggilan: z.string().optional(),
  sekolah: z.string().min(1, 'Sekolah wajib diisi'),
  kelas: z.string().min(1, 'Kelas wajib diisi'),
  nis: z.string().min(1, 'NIS wajib diisi'),
  mobile: z.string().min(1, 'No. HP wajib diisi'),
  tanggalLahir: z.string().optional(),
  jenisKelamin: z.string().optional(),
  image: z.object({ url: z.string() }).optional(),
});

export const updatePasswordSchema = z.object({
  oldPassword: z.string().min(1, 'Password lama wajib diisi'),
  newPassword: z.string().min(4, 'Password baru minimal 4 karakter'),
  confirmNewPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
});
