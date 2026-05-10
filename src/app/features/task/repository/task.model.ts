import mongoose, { Schema } from 'mongoose';
import { Task } from '../domain/task.entity';

export type TaskDocument = Task & mongoose.Document;

const taskSchema = new Schema(
  {
    course_id: { type: Schema.Types.ObjectId, ref: 'Course' },
    submission: { type: [Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

export const TaskModel = mongoose.model<TaskDocument>('Tasks', taskSchema);
