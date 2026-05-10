import { Course, Testimonial } from '../domain/course.entity';
import { ICourseRepository } from './course.repository';
import { PaginationOptions, FilterOptions, PaginatedResult } from '../../../common/types';
import { CourseModel } from './course.model';

export class MongoCourseRepository implements ICourseRepository {
  async findById(id: string): Promise<Course | null> {
    return CourseModel.findById(id).lean<Course>();
  }

  async findAll(options: PaginationOptions, filters: FilterOptions = {}): Promise<PaginatedResult<Course>> {
    const { page, limit } = options;

    const processedFilters: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(filters)) {
      if (typeof value === 'string') {
        try {
          const parsed = JSON.parse(value);
          if (typeof parsed === 'object') {
            const mongoFilter: Record<string, unknown> = {};
            for (const [op, val] of Object.entries(parsed as Record<string, unknown>)) {
              mongoFilter[`$${op}`] = val;
            }
            processedFilters[key] = mongoFilter;
          } else {
            processedFilters[key] = value;
          }
        } catch {
          processedFilters[key] = value;
        }
      } else {
        processedFilters[key] = value;
      }
    }

    const query = CourseModel.find(processedFilters);

    if (limit > 0) {
      const skip = (page - 1) * limit;
      query.skip(skip).limit(limit);
    }

    const [data, total] = await Promise.all([
      query.lean<Course[]>(),
      CourseModel.countDocuments(processedFilters),
    ]);

    return { data, total };
  }

  async findByCreator(creatorId: string): Promise<Course[]> {
    return CourseModel.find({ creator: creatorId }).lean<Course[]>();
  }

  async create(data: Partial<Course>): Promise<Course> {
    const doc = await CourseModel.create(data);
    return doc.toObject() as Course;
  }

  async updateById(id: string, data: Partial<Course>): Promise<Course | null> {
    return CourseModel.findByIdAndUpdate(id, data, { new: true }).lean<Course>();
  }

  async deleteById(id: string): Promise<void> {
    await CourseModel.findByIdAndDelete(id);
  }

  async addTestimonial(courseId: string, testimonial: Testimonial): Promise<Course | null> {
    return CourseModel.findByIdAndUpdate(
      courseId,
      { $push: { testimoni: testimonial } },
      { new: true },
    ).lean<Course>();
  }

  async incrementStudentCount(courseId: string): Promise<void> {
    await CourseModel.findByIdAndUpdate(courseId, { $inc: { jumlahSiswa: 1 } });
  }
}
