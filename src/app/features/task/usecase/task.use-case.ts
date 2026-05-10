import { Task } from '../domain/task.entity';
import { ITaskRepository } from '../repository/task.repository';
import { ICourseRepository } from '../../course/repository/course.repository';
import { IStudentRepository } from '../../student/repository/student.repository';
import { CreateTaskDto, UpdateTaskDto, SubmitTaskDto } from '../domain/task.dto';
import { AppError } from '../../../../shared/errors/AppError';

export class GetTasksUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository,
    private readonly courseRepo: ICourseRepository,
  ) {}

  async execute(courseId: string): Promise<Task[]> {
    const course = await this.courseRepo.findById(courseId);
    if (!course) {
      throw AppError.notFound('Course not Found.');
    }

    return this.taskRepo.findAllByCourseId(courseId);
  }
}

export class GetSingleTaskUseCase {
  constructor(private readonly taskRepo: ITaskRepository) {}

  async execute(courseId: string): Promise<Task> {
    const task = await this.taskRepo.findByCourseId(courseId);
    if (!task) {
      throw AppError.notFound('Task not Found.');
    }

    return task;
  }
}

export class CreateTaskUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository,
    private readonly courseRepo: ICourseRepository,
  ) {}

  async execute(courseId: string, dto: CreateTaskDto): Promise<Task> {
    if (!dto.submission) {
      throw AppError.badRequest('Invalid Task Credentials.');
    }

    const course = await this.courseRepo.findById(courseId);
    if (!course) {
      throw AppError.notFound('Course not Found.');
    }

    const existing = await this.taskRepo.findByCourseId(courseId);
    if (existing) {
      throw AppError.conflict('Task telah ada');
    }

    return this.taskRepo.create({ course_id: courseId, submission: dto.submission as any });
  }
}

export class UpdateTaskUseCase {
  constructor(private readonly taskRepo: ITaskRepository) {}

  async execute(taskId: string, dto: UpdateTaskDto): Promise<void> {
    if (!dto.title || !dto.description || !dto.start || !dto.end) {
      throw AppError.badRequest('Invalid Task Credentials.');
    }

    await this.taskRepo.updateById(taskId, dto as any);
  }
}

export class DeleteTaskUseCase {
  constructor(private readonly taskRepo: ITaskRepository) {}

  async execute(taskId: string): Promise<void> {
    await this.taskRepo.deleteById(taskId);
  }
}

export class SubmitTaskUseCase {
  constructor(
    private readonly taskRepo: ITaskRepository,
    private readonly studentRepo: IStudentRepository,
  ) {}

  async execute(taskId: string, userId: string, dto: SubmitTaskDto): Promise<void> {
    if (!dto.answer) {
      throw AppError.badRequest('Invalid Answer.');
    }

    const student = await this.studentRepo.findById(userId);
    if (!student) {
      throw AppError.notFound('Student not found.');
    }

    const task = await this.taskRepo.findById(taskId);
    if (!task) {
      throw AppError.notFound('Task not found.');
    }

    const alreadySubmitted = task.submission.some(
      (s) => s.student && String(s.student._id) === String(student._id),
    );
    if (alreadySubmitted) {
      throw AppError.conflict('You Already Submitted.');
    }

    const { password: _, enrolled: __, ...studentData } = student;
    await this.taskRepo.addSubmission(taskId, {
      answer: dto.answer,
      student: studentData as any,
    });
  }
}

export class SetScoreUseCase {
  constructor(private readonly studentRepo: IStudentRepository) {}

  async execute(userId: string, courseId: string, score: number): Promise<void> {
    const student = await this.studentRepo.findById(userId);
    if (!student) {
      throw AppError.notFound('User does not exist.');
    }

    await this.studentRepo.updateById(userId, {
      score: { courseId, score },
    });
  }
}

export class GiveMarkUseCase {
  constructor(private readonly taskRepo: ITaskRepository) {}

  async execute(submissionId: string, marks: number): Promise<void> {
    if (!marks) {
      throw AppError.badRequest('Invalid Mark.');
    }

    await this.taskRepo.setSubmissionMark(submissionId, marks);
  }
}
