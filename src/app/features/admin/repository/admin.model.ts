import mongoose, { Schema, Document } from 'mongoose';
import { Admin } from '../domain/admin.entity';

export type AdminDocument = Admin & Document;

const adminSchema = new Schema<AdminDocument>(
  {
    username: { type: String, required: true, trim: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    mobile: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    type: { type: String, default: 'admin' },
  },
  { timestamps: true },
);

export const AdminModel = mongoose.model<AdminDocument>('Admin', adminSchema);
