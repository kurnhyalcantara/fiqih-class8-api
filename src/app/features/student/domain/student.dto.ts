import { ImageObject } from '../../../common/types';

export interface UpdateStudentProfileDto {
  namaLengkap: string;
  namaPanggilan?: string;
  sekolah: string;
  kelas: string;
  nis: string;
  mobile: string;
  tanggalLahir?: string;
  jenisKelamin?: string;
  image?: ImageObject;
}

export interface UpdatePasswordDto {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}
