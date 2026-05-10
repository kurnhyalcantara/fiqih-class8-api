import mongoose, { Schema, Document } from 'mongoose';
import { Blog } from '../domain/blog.entity';

export type BlogDocument = Blog & Document;

const blogSchema = new Schema<BlogDocument>(
  {
    title: { type: String, trim: true, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    images: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export const BlogModel = mongoose.model<BlogDocument>('Blogs', blogSchema);
