import { Lesson } from '../domain/lesson.entity';
import { ILessonRepository } from './lesson.repository';
import { LessonModel } from './lesson.model';

export class MongoLessonRepository implements ILessonRepository {
  async findByCourseId(courseId: string): Promise<Lesson | null> {
    return LessonModel.findOne({ course_id: courseId }).lean<Lesson>();
  }

  async findAllByCourseId(courseId: string): Promise<Lesson[]> {
    return LessonModel.find({ course_id: courseId }).select('-course_id').lean<Lesson[]>();
  }

  async findById(id: string): Promise<Lesson | null> {
    return LessonModel.findById(id).lean<Lesson>();
  }

  async create(data: Partial<Lesson>): Promise<Lesson> {
    const doc = await LessonModel.create(data);
    return doc.toObject() as Lesson;
  }

  async updateById(id: string, data: Partial<Lesson>): Promise<Lesson | null> {
    return LessonModel.findByIdAndUpdate(id, data, { new: true }).lean<Lesson>();
  }

  async deleteById(id: string): Promise<void> {
    await LessonModel.findByIdAndDelete(id);
  }
}
