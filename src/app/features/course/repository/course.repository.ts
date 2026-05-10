import { Course, Testimonial } from '../domain/course.entity';
import { PaginationOptions, FilterOptions, PaginatedResult } from '../../../common/types';

export interface ICourseRepository {
  findById(id: string): Promise<Course | null>;
  findAll(options: PaginationOptions, filters?: FilterOptions): Promise<PaginatedResult<Course>>;
  findByCreator(creatorId: string): Promise<Course[]>;
  create(data: Partial<Course>): Promise<Course>;
  updateById(id: string, data: Partial<Course>): Promise<Course | null>;
  deleteById(id: string): Promise<void>;
  addTestimonial(courseId: string, testimonial: Testimonial): Promise<Course | null>;
  incrementStudentCount(courseId: string): Promise<void>;
}
