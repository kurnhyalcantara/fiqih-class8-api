import { ImageObject } from '../../../common/types';
import { Admin } from '../../admin/domain/admin.entity';

export interface Course {
  _id: string;
  creator: string;
  title: string;
  banner: ImageObject;
  kelas: string;
  semester: string;
  jumlahPertemuan: number;
  category: string[];
  alokasiWaktu: number;
  jumlahSiswa: number;
  indikatorPencapaianKompetensi: string[];
  metode: string[];
  description: string;
  instructor: Omit<Admin, 'password'>;
  testimoni: Testimonial[];
  token: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Testimonial {
  _id?: string;
  rating: number;
  comment: string;
  author: string;
  image?: ImageObject;
  createdAt?: Date;
  updatedAt?: Date;
}
