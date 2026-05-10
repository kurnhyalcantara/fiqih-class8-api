import mongoose, { Schema } from 'mongoose';
import { Student } from '../domain/student.entity';

export type StudentDocument = Student & mongoose.Document;

const studentSchema = new Schema(
  {
    namaLengkap: { type: String, required: true, trim: true },
    namaPanggilan: { type: String, trim: true, default: '' },
    sekolah: { type: String, trim: true, default: '' },
    kelas: { type: String, required: true, trim: true },
    nis: { type: String, required: true, trim: true, unique: true },
    mobile: { type: String, required: true, trim: true, unique: true },
    tanggalLahir: { type: String, default: '01-01-2010' },
    jenisKelamin: { type: String, default: 'male' },
    password: { type: String, required: true },
    enrolled: { type: [Schema.Types.Mixed], default: [] },
    image: { type: Schema.Types.Mixed, default: { url: '' } },
    avatarLetter: { type: String },
    score: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

export const StudentModel = mongoose.model<StudentDocument>('Student', studentSchema);
