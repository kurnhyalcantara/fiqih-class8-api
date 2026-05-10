import { ImageObject } from '../../../common/types';

export interface CreateCourseDto {
  title: string;
  banner: ImageObject;
  kelas: string;
  semester: string;
  jumlahPertemuan: number;
  category: string[];
  alokasiWaktu: number;
  indikatorPencapaianKompetensi: string[];
  metode: string[];
  description: string;
  token: string;
}

export interface UpdateCourseDto {
  title: string;
  banner: ImageObject;
  kelas: string;
  semester: string;
  jumlahPertemuan: number;
  category: string[];
  alokasiWaktu: number;
  indikatorPencapaianKompetensi: string[];
  metode: string[];
  description: string;
}

export interface ReviewCourseDto {
  rating: number;
  comment: string;
}

export interface EnrollCourseDto {
  enrolled: Array<{ courseDetails: { _id: string; jumlahSiswa: number } }>;
  token: string;
}
