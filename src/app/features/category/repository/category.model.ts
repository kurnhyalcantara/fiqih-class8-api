import mongoose, { Schema, Document } from 'mongoose';
import { Category } from '../domain/category.entity';

export type CategoryDocument = Category & Document;

const categorySchemaDefinition = {
  name: { type: String, trim: true, required: true, unique: true },
};

const courseCategorySchema = new Schema<CategoryDocument>(categorySchemaDefinition, { timestamps: true });
const blogCategorySchema = new Schema<CategoryDocument>(categorySchemaDefinition, { timestamps: true });

export const CourseCategoryModel = mongoose.model<CategoryDocument>('CourseCategory', courseCategorySchema);
export const BlogCategoryModel = mongoose.model<CategoryDocument>('BlogCategory', blogCategorySchema);
