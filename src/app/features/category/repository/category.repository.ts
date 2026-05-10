import { Category } from '../domain/category.entity';

export interface ICategoryRepository {
  findAll(): Promise<Category[]>;
  findById(id: string): Promise<Category | null>;
  findByName(name: string): Promise<Category | null>;
  create(name: string): Promise<Category>;
  updateById(id: string, name: string): Promise<Category | null>;
  deleteById(id: string): Promise<void>;
}
