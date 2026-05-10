import { ImageObject } from '../../../common/types';
import { Course } from '../../course/domain/course.entity';

export interface Student {
  _id: string;
  namaLengkap: string;
  namaPanggilan: string;
  sekolah: string;
  kelas: string;
  nis: string;
  mobile: string;
  tanggalLahir: string;
  jenisKelamin: string;
  password: string;
  enrolled: EnrolledCourse[];
  image: ImageObject;
  avatarLetter: string;
  score: StudentScore;
  createdAt: Date;
  updatedAt: Date;
}

export interface EnrolledCourse {
  courseDetails: Course;
}

export interface StudentScore {
  courseId?: string;
  score?: number;
}
