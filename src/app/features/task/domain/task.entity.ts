import { Student } from '../../student/domain/student.entity';

export interface Task {
  _id: string;
  course_id: string;
  submission: TaskSubmission[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskSubmission {
  _id?: string;
  answer: string;
  student: Omit<Student, 'password' | 'enrolled'>;
  marks?: number;
  createdAt?: Date;
}
