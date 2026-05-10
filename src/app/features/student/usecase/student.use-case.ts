import { Student } from '../domain/student.entity';
import { IStudentRepository } from '../repository/student.repository';
import { IHashService } from '../../../../infrastructure/services/hash/hash.interface';
import { UpdateStudentProfileDto, UpdatePasswordDto } from '../domain/student.dto';
import { AppError } from '../../../../shared/errors/AppError';

export class GetStudentProfileUseCase {
  constructor(private readonly studentRepo: IStudentRepository) {}

  async execute(userId: string): Promise<Omit<Student, 'password'>> {
    const student = await this.studentRepo.findById(userId);
    if (!student) {
      throw AppError.notFound("User Doesn't Exist.");
    }

    const { password: _, ...profile } = student;
    return profile;
  }
}

export class UpdateStudentProfileUseCase {
  constructor(private readonly studentRepo: IStudentRepository) {}

  async execute(userId: string, dto: UpdateStudentProfileDto): Promise<void> {
    if (!dto.namaLengkap || !dto.sekolah || !dto.kelas || !dto.nis || !dto.mobile) {
      throw AppError.badRequest('Harap isi kolom yang diberi tanda merah');
    }

    await this.studentRepo.updateById(userId, dto);
  }
}

export class UpdateStudentPasswordUseCase {
  constructor(
    private readonly studentRepo: IStudentRepository,
    private readonly hashService: IHashService,
  ) {}

  async execute(userId: string, dto: UpdatePasswordDto): Promise<void> {
    if (!dto.oldPassword || !dto.newPassword || !dto.confirmNewPassword) {
      throw AppError.badRequest('Harap isi semua kolom yang diminta');
    }

    const student = await this.studentRepo.findById(userId);
    if (!student) {
      throw AppError.notFound("User Doesn't Exist.");
    }

    const isMatch = await this.hashService.compare(dto.oldPassword, student.password);
    if (!isMatch) {
      throw AppError.badRequest('Password lama tidak cocok');
    }

    if (dto.newPassword.length < 4) {
      throw AppError.badRequest('Password baru terlalu pendek. Minimal 4 karakter');
    }

    if (dto.newPassword !== dto.confirmNewPassword) {
      throw AppError.badRequest('Password baru tidak cocok dengan konfirmasinya');
    }

    const hashed = await this.hashService.hash(dto.newPassword);
    await this.studentRepo.updateById(userId, { password: hashed });
  }
}
