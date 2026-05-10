export interface CreateLessonDto {
  materi: Array<Record<string, unknown>>;
}

export interface UpdateLessonDto {
  title: string;
  videos: string[];
}
