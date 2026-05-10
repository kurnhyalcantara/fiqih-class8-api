import { Task, TaskSubmission } from '../domain/task.entity';

export interface ITaskRepository {
  findByCourseId(courseId: string): Promise<Task | null>;
  findAllByCourseId(courseId: string): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  create(data: Partial<Task>): Promise<Task>;
  updateById(id: string, data: Partial<Task>): Promise<Task | null>;
  deleteById(id: string): Promise<void>;
  addSubmission(taskId: string, submission: TaskSubmission): Promise<Task | null>;
  setSubmissionMark(submissionId: string, marks: number): Promise<void>;
}
