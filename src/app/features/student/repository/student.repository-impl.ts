import { Student } from '../domain/student.entity';
import { IStudentRepository } from './student.repository';
import { StudentModel } from './student.model';

export class MongoStudentRepository implements IStudentRepository {
  async findById(id: string): Promise<Student | null> {
    return StudentModel.findById(id).lean<Student>();
  }

  async findByMobile(mobile: string): Promise<Student | null> {
    return StudentModel.findOne({ mobile }).lean<Student>();
  }

  async create(data: Partial<Student>): Promise<Student> {
    const doc = await StudentModel.create(data);
    return doc.toObject() as Student;
  }

  async updateById(id: string, data: Partial<Student>): Promise<Student | null> {
    return StudentModel.findByIdAndUpdate(id, data, { new: true }).lean<Student>();
  }
}
