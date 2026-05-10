import mongoose, { Schema, Document } from 'mongoose';
import { Job } from '../domain/job.entity';

export type JobDocument = Job & Document;

const jobSeekerSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String },
    cv: { data: Buffer, contentType: String },
  },
  { timestamps: true },
);

const jobSchema = new Schema<JobDocument>(
  {
    title: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    company: { type: String, trim: true },
    dateFrom: { type: String, required: true, trim: true },
    dateTo: { type: String, trim: true },
    salaryFrom: { type: String, required: true, trim: true },
    salaryTo: { type: String },
    applied: [jobSeekerSchema],
  },
  { timestamps: true },
);

export const JobModel = mongoose.model<JobDocument>('Job', jobSchema);
