import mongoose, { Schema } from 'mongoose';
import { Course } from '../domain/course.entity';

export type CourseDocument = Course & mongoose.Document;

const testimonialSchema = new Schema(
  {
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    author: { type: String },
    image: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

const courseSchema = new Schema(
  {
    creator: { type: Schema.Types.ObjectId, ref: 'Admin' },
    title: { type: String, trim: true, required: true },
    banner: { type: Schema.Types.Mixed, required: true },
    kelas: { type: String, required: true },
    semester: { type: String, required: true },
    jumlahPertemuan: { type: Number, required: true },
    category: { type: [String], default: [] },
    alokasiWaktu: { type: Number, required: true },
    jumlahSiswa: { type: Number, default: 0 },
    indikatorPencapaianKompetensi: { type: [String], default: [] },
    metode: { type: [String], default: [] },
    description: { type: String, required: true },
    instructor: { type: Schema.Types.Mixed, required: true },
    testimoni: [testimonialSchema],
    token: { type: String, required: true },
  },
  { timestamps: true },
);

export const CourseModel = mongoose.model<CourseDocument>('Course', courseSchema);
