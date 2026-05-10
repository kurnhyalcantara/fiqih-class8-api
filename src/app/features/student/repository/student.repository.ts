import { Student } from '../domain/student.entity';

export interface IStudentRepository {
  findById(id: string): Promise<Student | null>;
  findByMobile(mobile: string): Promise<Student | null>;
  create(data: Partial<Student>): Promise<Student>;
  updateById(id: string, data: Partial<Student>): Promise<Student | null>;
}
