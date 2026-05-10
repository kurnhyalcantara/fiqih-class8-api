export interface CreateTaskDto {
  submission: Array<Record<string, unknown>>;
}

export interface UpdateTaskDto {
  title: string;
  description: string;
  start: string;
  end: string;
}

export interface SubmitTaskDto {
  answer: string;
}
