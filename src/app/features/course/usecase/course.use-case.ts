import { Course } from '../domain/course.entity';
import { ICourseRepository } from '../repository/course.repository';
import { IAdminRepository } from '../../admin/repository/admin.repository';
import { IStudentRepository } from '../../student/repository/student.repository';
import { ILessonRepository } from '../../lesson/repository/lesson.repository';
import { ITaskRepository } from '../../task/repository/task.repository';
import { IHashService } from '../../../../infrastructure/services/hash/hash.interface';
import { PaginationQuery } from '../../../common/types';
import { CreateCourseDto, UpdateCourseDto, ReviewCourseDto, EnrollCourseDto } from '../domain/course.dto';
import { AppError } from '../../../../shared/errors/AppError';

export class CreateCourseUseCase {
  constructor(
    private readonly courseRepo: ICourseRepository,
    private readonly adminRepo: IAdminRepository,
    private readonly hashService: IHashService,
  ) {}

  async execute(adminId: string, dto: CreateCourseDto): Promise<Course> {
    if (!dto.title || !dto.banner || !dto.kelas || !dto.semester ||
        !dto.jumlahPertemuan || !dto.category || !dto.alokasiWaktu ||
        !dto.indikatorPencapaianKompetensi || !dto.metode || !dto.description || !dto.token) {
      throw AppError.badRequest('Invalid Course Credentials.');
    }

    const admin = await this.adminRepo.findById(adminId);
    if (!admin) {
      throw AppError.notFound('Admin not found.');
    }

    const hashedToken = await this.hashService.hash(dto.token);
    const { password: _, ...instructorData } = admin;

    const course = await this.courseRepo.create({
      creator: adminId,
      title: dto.title,
      banner: dto.banner,
      kelas: dto.kelas,
      semester: dto.semester,
      jumlahPertemuan: dto.jumlahPertemuan,
      category: dto.category,
      alokasiWaktu: dto.alokasiWaktu,
      indikatorPencapaianKompetensi: dto.indikatorPencapaianKompetensi,
      metode: dto.metode,
      description: dto.description,
      instructor: instructorData as Course['instructor'],
      token: hashedToken,
    });

    return course;
  }
}

export class GetCoursesUseCase {
  constructor(private readonly courseRepo: ICourseRepository) {}

  async execute(query: PaginationQuery & Record<string, unknown>) {
    const { page = 1, limit = 8, ...filters } = query;
    return this.courseRepo.findAll({ page, limit }, filters);
  }
}

export class GetAllCoursesUseCase {
  constructor(private readonly courseRepo: ICourseRepository) {}

  async execute() {
    return this.courseRepo.findAll({ page: 1, limit: 0 });
  }
}

export class GetCourseDetailsUseCase {
  constructor(
    private readonly courseRepo: ICourseRepository,
    private readonly taskRepo: ITaskRepository,
    private readonly lessonRepo: ILessonRepository,
  ) {}

  async execute(courseId: string) {
    const courseDetails = await this.courseRepo.findById(courseId);
    if (!courseDetails) {
      throw AppError.notFound('Course not found.');
    }

    const tasks = await this.taskRepo.findAllByCourseId(courseId);
    const lessons = await this.lessonRepo.findAllByCourseId(courseId);

    return { courseDetails, tasks, lessons };
  }
}

export class UpdateCourseUseCase {
  constructor(private readonly courseRepo: ICourseRepository) {}

  async execute(courseId: string, dto: UpdateCourseDto): Promise<void> {
    if (!dto.title || !dto.banner || !dto.kelas || !dto.semester ||
        !dto.jumlahPertemuan || !dto.category || !dto.alokasiWaktu ||
        !dto.indikatorPencapaianKompetensi || !dto.metode || !dto.description) {
      throw AppError.badRequest('Invalid Course Details.');
    }

    await this.courseRepo.updateById(courseId, dto);
  }
}

export class DeleteCourseUseCase {
  constructor(private readonly courseRepo: ICourseRepository) {}

  async execute(courseId: string): Promise<void> {
    await this.courseRepo.deleteById(courseId);
  }
}

export class ReviewCourseUseCase {
  constructor(
    private readonly courseRepo: ICourseRepository,
    private readonly studentRepo: IStudentRepository,
  ) {}

  async execute(courseId: string, userId: string, dto: ReviewCourseDto): Promise<void> {
    if (!dto.rating || !dto.comment) {
      throw AppError.badRequest('Komentar tidak valid');
    }
    if (dto.comment.length < 3) {
      throw AppError.badRequest('Komentar anda terlalu pendek');
    }

    const course = await this.courseRepo.findById(courseId);
    if (!course) {
      throw AppError.notFound('Course Not Found.');
    }

    const student = await this.studentRepo.findById(userId);
    if (!student) {
      throw AppError.notFound('Student Not Found.');
    }

    await this.courseRepo.addTestimonial(courseId, {
      rating: dto.rating,
      comment: dto.comment,
      author: student.namaLengkap,
      image: student.image,
    });
  }
}

export class EnrollCourseUseCase {
  constructor(
    private readonly courseRepo: ICourseRepository,
    private readonly studentRepo: IStudentRepository,
    private readonly hashService: IHashService,
  ) {}

  async execute(courseId: string, userId: string, dto: EnrollCourseDto): Promise<void> {
    const student = await this.studentRepo.findById(userId);
    if (!student) {
      throw AppError.notFound('User does not exist.');
    }

    const course = await this.courseRepo.findById(courseId);
    if (!course) {
      throw AppError.notFound('Course not found.');
    }

    const isValidToken = await this.hashService.compare(dto.token, course.token);
    if (!isValidToken) {
      throw AppError.badRequest('Token Salah');
    }

    await this.studentRepo.updateById(userId, { enrolled: dto.enrolled as any });

    for (const item of dto.enrolled) {
      await this.courseRepo.incrementStudentCount(item.courseDetails._id);
    }
  }
}

export class GetAdminCoursesUseCase {
  constructor(private readonly courseRepo: ICourseRepository) {}

  async execute(adminId: string): Promise<Course[]> {
    return this.courseRepo.findByCreator(adminId);
  }
}
