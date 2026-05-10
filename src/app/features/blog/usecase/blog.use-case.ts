import { IBlogRepository } from '../repository/blog.repository';
import { CreateBlogDto, UpdateBlogDto } from '../domain/blog.dto';
import { PaginationQuery } from '../../../common/types';
import { AppError } from '../../../../shared/errors/AppError';

export class CreateBlogUseCase {
  constructor(private readonly blogRepo: IBlogRepository) {}

  async execute(dto: CreateBlogDto): Promise<void> {
    if (!dto.title || !dto.description || !dto.category) {
      throw AppError.badRequest('Invalid Blog Details.');
    }
    if (!dto.images) {
      throw AppError.badRequest('No Image is Selected.');
    }

    await this.blogRepo.create(dto);
  }
}

export class GetBlogsUseCase {
  constructor(private readonly blogRepo: IBlogRepository) {}

  async execute(query: PaginationQuery) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 6;
    return this.blogRepo.findAll({ page, limit });
  }
}

export class UpdateBlogUseCase {
  constructor(private readonly blogRepo: IBlogRepository) {}

  async execute(blogId: string, dto: UpdateBlogDto): Promise<void> {
    if (!dto.title || !dto.description || !dto.category) {
      throw AppError.badRequest('Invalid Blog Details.');
    }
    if (!dto.images) {
      throw AppError.badRequest('No Image is Selected.');
    }

    await this.blogRepo.updateById(blogId, dto);
  }
}

export class DeleteBlogUseCase {
  constructor(private readonly blogRepo: IBlogRepository) {}

  async execute(blogId: string): Promise<void> {
    await this.blogRepo.deleteById(blogId);
  }
}
