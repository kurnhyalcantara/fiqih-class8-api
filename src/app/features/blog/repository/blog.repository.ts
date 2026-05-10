import { Blog } from '../domain/blog.entity';
import { PaginationOptions, PaginatedResult } from '../../../common/types';

export interface IBlogRepository {
  findAll(options: PaginationOptions): Promise<PaginatedResult<Blog>>;
  findById(id: string): Promise<Blog | null>;
  create(data: Partial<Blog>): Promise<Blog>;
  updateById(id: string, data: Partial<Blog>): Promise<Blog | null>;
  deleteById(id: string): Promise<void>;
}
