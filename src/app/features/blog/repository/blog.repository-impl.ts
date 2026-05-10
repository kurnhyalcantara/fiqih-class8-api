import { Blog } from '../domain/blog.entity';
import { IBlogRepository } from './blog.repository';
import { PaginationOptions, PaginatedResult } from '../../../common/types';
import { BlogModel } from './blog.model';

export class MongoBlogRepository implements IBlogRepository {
  async findAll(options: PaginationOptions): Promise<PaginatedResult<Blog>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      BlogModel.find().skip(skip).limit(limit).lean<Blog[]>(),
      BlogModel.countDocuments(),
    ]);

    return { data, total };
  }

  async findById(id: string): Promise<Blog | null> {
    return BlogModel.findById(id).lean<Blog>();
  }

  async create(data: Partial<Blog>): Promise<Blog> {
    const doc = await BlogModel.create(data);
    return doc.toObject() as Blog;
  }

  async updateById(id: string, data: Partial<Blog>): Promise<Blog | null> {
    return BlogModel.findByIdAndUpdate(id, data, { new: true }).lean<Blog>();
  }

  async deleteById(id: string): Promise<void> {
    await BlogModel.findByIdAndDelete(id);
  }
}
