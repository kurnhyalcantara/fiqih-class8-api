import { Task, TaskSubmission } from '../domain/task.entity';
import { ITaskRepository } from './task.repository';
import { TaskModel } from './task.model';

export class MongoTaskRepository implements ITaskRepository {
  async findByCourseId(courseId: string): Promise<Task | null> {
    return TaskModel.findOne({ course_id: courseId }).lean<Task>();
  }

  async findAllByCourseId(courseId: string): Promise<Task[]> {
    return TaskModel.find({ course_id: courseId }).select('-course_id').lean<Task[]>();
  }

  async findById(id: string): Promise<Task | null> {
    return TaskModel.findById(id).lean<Task>();
  }

  async create(data: Partial<Task>): Promise<Task> {
    const doc = await TaskModel.create(data);
    return doc.toObject() as Task;
  }

  async updateById(id: string, data: Partial<Task>): Promise<Task | null> {
    return TaskModel.findByIdAndUpdate(id, data, { new: true }).lean<Task>();
  }

  async deleteById(id: string): Promise<void> {
    await TaskModel.findByIdAndDelete(id);
  }

  async addSubmission(taskId: string, submission: TaskSubmission): Promise<Task | null> {
    return TaskModel.findByIdAndUpdate(
      taskId,
      { $push: { submission } },
      { new: true },
    ).lean<Task>();
  }

  async setSubmissionMark(submissionId: string, marks: number): Promise<void> {
    await TaskModel.findOneAndUpdate(
      { submission: { $elemMatch: { _id: submissionId } } },
      { $set: { 'submission.$.marks': marks } },
    );
  }
}
