import { Lesson } from '../domain/lesson.entity';

export interface ILessonRepository {
  findByCourseId(courseId: string): Promise<Lesson | null>;
  findAllByCourseId(courseId: string): Promise<Lesson[]>;
  findById(id: string): Promise<Lesson | null>;
  create(data: Partial<Lesson>): Promise<Lesson>;
  updateById(id: string, data: Partial<Lesson>): Promise<Lesson | null>;
  deleteById(id: string): Promise<void>;
}
