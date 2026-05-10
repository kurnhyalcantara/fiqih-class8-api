import mongoose, { Schema } from 'mongoose';
import { Lesson } from '../domain/lesson.entity';

export type LessonDocument = Lesson & mongoose.Document;

const lessonSchema = new Schema(
  {
    course_id: { type: Schema.Types.ObjectId, ref: 'Course' },
    materi: { type: [Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

export const LessonModel = mongoose.model<LessonDocument>('Lessons', lessonSchema);
