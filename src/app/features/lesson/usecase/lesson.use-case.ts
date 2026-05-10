import { Lesson } from '../domain/lesson.entity';
import { ILessonRepository } from '../repository/lesson.repository';
import { ICourseRepository } from '../../course/repository/course.repository';
import { CreateLessonDto, UpdateLessonDto } from '../domain/lesson.dto';
import { AppError } from '../../../../shared/errors/AppError';

export class GetLessonUseCase {
  constructor(
    private readonly lessonRepo: ILessonRepository,
    private readonly courseRepo: ICourseRepository,
  ) {}

  async execute(courseId: string): Promise<Lesson | null> {
    const course = await this.courseRepo.findById(courseId);
    if (!course) {
      throw AppError.notFound('Course not Found.');
    }

    return this.lessonRepo.findByCourseId(courseId);
  }
}

export class CreateLessonUseCase {
  constructor(
    private readonly lessonRepo: ILessonRepository,
    private readonly courseRepo: ICourseRepository,
  ) {}

  async execute(courseId: string, dto: CreateLessonDto): Promise<Lesson> {
    if (!dto.materi) {
      throw AppError.badRequest('Invalid Lesson Credentials.');
    }

    const course = await this.courseRepo.findById(courseId);
    if (!course) {
      throw AppError.notFound('Course not Found.');
    }

    const existing = await this.lessonRepo.findByCourseId(courseId);
    if (existing) {
      throw AppError.conflict('Lesson telah ada');
    }

    return this.lessonRepo.create({ course_id: courseId, materi: dto.materi });
  }
}

export class UpdateLessonUseCase {
  constructor(private readonly lessonRepo: ILessonRepository) {}

  async execute(lessonId: string, dto: UpdateLessonDto): Promise<void> {
    if (!dto.title || !dto.videos) {
      throw AppError.badRequest('Invalid Lesson Credentials.');
    }

    await this.lessonRepo.updateById(lessonId, dto as any);
  }
}

export class DeleteLessonUseCase {
  constructor(private readonly lessonRepo: ILessonRepository) {}

  async execute(lessonId: string): Promise<void> {
    await this.lessonRepo.deleteById(lessonId);
  }
}
