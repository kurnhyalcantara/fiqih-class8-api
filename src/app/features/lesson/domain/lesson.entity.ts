export interface Lesson {
  _id: string;
  course_id: string;
  materi: LessonMaterial[];
  createdAt: Date;
  updatedAt: Date;
}

export interface LessonMaterial {
  title?: string;
  videos?: string[];
  [key: string]: unknown;
}
