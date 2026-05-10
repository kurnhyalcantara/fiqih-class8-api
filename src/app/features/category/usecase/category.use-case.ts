import { Category } from '../domain/category.entity';
import { ICategoryRepository } from '../repository/category.repository';
import { CreateCategoryDto } from '../domain/category.dto';
import { AppError } from '../../../../shared/errors/AppError';

export class GetCategoriesUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(): Promise<Category[]> {
    return this.categoryRepo.findAll();
  }
}

export class CreateCategoryUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(dto: CreateCategoryDto): Promise<Category> {
    if (!dto.name) {
      throw AppError.badRequest('Invalid Category.');
    }

    const existing = await this.categoryRepo.findByName(dto.name);
    if (existing) {
      throw AppError.conflict('This Category Already Exists.');
    }

    return this.categoryRepo.create(dto.name);
  }
}

export class UpdateCategoryUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(categoryId: string, name: string): Promise<void> {
    const existing = await this.categoryRepo.findByName(name);
    if (existing) {
      throw AppError.conflict('This Category Already Exists.');
    }

    await this.categoryRepo.updateById(categoryId, name);
  }
}

export class DeleteCategoryUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(categoryId: string): Promise<void> {
    await this.categoryRepo.deleteById(categoryId);
  }
}
