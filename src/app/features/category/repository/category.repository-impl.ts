import { Model, Document } from 'mongoose';
import { Category } from '../domain/category.entity';
import { ICategoryRepository } from './category.repository';

export class MongoCategoryRepository implements ICategoryRepository {
  constructor(private readonly model: Model<Category & Document>) {}

  async findAll(): Promise<Category[]> {
    return this.model.find().lean<Category[]>();
  }

  async findById(id: string): Promise<Category | null> {
    return this.model.findById(id).lean<Category>();
  }

  async findByName(name: string): Promise<Category | null> {
    return this.model.findOne({ name }).lean<Category>();
  }

  async create(name: string): Promise<Category> {
    const doc = await this.model.create({ name });
    return doc.toObject() as Category;
  }

  async updateById(id: string, name: string): Promise<Category | null> {
    return this.model.findByIdAndUpdate(id, { name }, { new: true }).lean<Category>();
  }

  async deleteById(id: string): Promise<void> {
    await this.model.findByIdAndDelete(id);
  }
}
