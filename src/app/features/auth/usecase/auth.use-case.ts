import { AppError } from '../../../../shared/errors/AppError';
import { IStudentRepository } from '../../student/repository/student.repository';
import { IAdminRepository } from '../../admin/repository/admin.repository';
import { IAuthService } from '../../../../infrastructure/services/jwt/jwt.interface';
import { IHashService } from '../../../../infrastructure/services/hash/hash.interface';
import { TokenPair } from '../../../common/types';
import { RegisterStudentDto, LoginStudentDto, RegisterAdminDto, LoginAdminDto } from '../domain/auth.dto';

export class RegisterStudentUseCase {
  constructor(
    private readonly studentRepo: IStudentRepository,
    private readonly authService: IAuthService,
    private readonly hashService: IHashService,
  ) {}

  async execute(dto: RegisterStudentDto): Promise<{ tokens: TokenPair; user: { name: string; mobile: string } }> {
    if (!dto.name || !dto.mobile || !dto.password) {
      throw AppError.badRequest('Harap isi semua kolom yang diperlukan');
    }

    const mobile = dto.mobile.startsWith('0') ? dto.mobile.substring(1) : dto.mobile;

    const existing = await this.studentRepo.findByMobile(mobile);
    if (existing) {
      throw AppError.conflict('No. HP sudah terdaftar');
    }

    const hashedPassword = await this.hashService.hash(dto.password);
    const nis = `NIS${Date.now()}`;

    const student = await this.studentRepo.create({
      namaLengkap: dto.name,
      mobile,
      password: hashedPassword,
      kelas: '8',
      nis,
      avatarLetter: dto.name.charAt(0).toUpperCase(),
    });

    const accessToken = this.authService.createAccessToken({ id: student._id });
    const refreshToken = this.authService.createRefreshToken({ id: student._id });

    return {
      tokens: { accessToken, refreshToken },
      user: { name: student.namaLengkap, mobile: student.mobile },
    };
  }
}

export class LoginStudentUseCase {
  constructor(
    private readonly studentRepo: IStudentRepository,
    private readonly authService: IAuthService,
    private readonly hashService: IHashService,
  ) {}

  async execute(dto: LoginStudentDto): Promise<{ tokens: TokenPair; user: { name: string; nis: string } }> {
    if (!dto.mobile || !dto.password) {
      throw AppError.badRequest('Harap isi semua kolom yang diperlukan');
    }

    const mobile = dto.mobile.startsWith('0') ? dto.mobile.substring(1) : dto.mobile;

    const student = await this.studentRepo.findByMobile(mobile);
    if (!student) {
      throw AppError.badRequest('No. HP tidak terdaftar');
    }

    const isMatch = await this.hashService.compare(dto.password, student.password);
    if (!isMatch) {
      throw AppError.badRequest('Password salah');
    }

    const accessToken = this.authService.createAccessToken({ id: student._id });
    const refreshToken = this.authService.createRefreshToken({ id: student._id });

    return {
      tokens: { accessToken, refreshToken },
      user: { name: student.namaLengkap, nis: student.nis },
    };
  }
}

export class RegisterAdminUseCase {
  constructor(
    private readonly adminRepo: IAdminRepository,
    private readonly authService: IAuthService,
    private readonly hashService: IHashService,
  ) {}

  async execute(dto: RegisterAdminDto): Promise<{ tokens: TokenPair; user: { username: string; name: string; type: string } }> {
    if (!dto.username || !dto.password || !dto.rePassword) {
      throw AppError.badRequest('Invalid Credentials.');
    }

    const existing = await this.adminRepo.findByUsername(dto.username);
    if (existing) {
      throw AppError.conflict('This User Already Exists.');
    }

    if (dto.password.length < 4) {
      throw AppError.badRequest('Password must be at least 4 characters long.');
    }

    if (dto.password !== dto.rePassword) {
      throw AppError.badRequest("Password Doesn't Match.");
    }

    const hashedPassword = await this.hashService.hash(dto.password);
    const admin = await this.adminRepo.create({
      username: dto.username,
      name: dto.name,
      mobile: dto.mobile,
      email: dto.email,
      password: hashedPassword,
    });

    const accessToken = this.authService.createAccessToken({ id: admin._id });
    const refreshToken = this.authService.createRefreshToken({ id: admin._id });

    return {
      tokens: { accessToken, refreshToken },
      user: { username: admin.username, name: admin.name, type: admin.type },
    };
  }
}

export class LoginAdminUseCase {
  constructor(
    private readonly adminRepo: IAdminRepository,
    private readonly authService: IAuthService,
    private readonly hashService: IHashService,
  ) {}

  async execute(dto: LoginAdminDto): Promise<{ tokens: TokenPair; user: { username: string; name: string; type: string } }> {
    if (!dto.username || !dto.password) {
      throw AppError.badRequest('Invalid Credentials.');
    }

    const admin = await this.adminRepo.findByUsername(dto.username);
    if (!admin) {
      throw AppError.notFound("User Doesn't Exist.");
    }

    const isMatch = await this.hashService.compare(dto.password, admin.password);
    if (!isMatch) {
      throw AppError.badRequest('Incorrect Password.');
    }

    const accessToken = this.authService.createAccessToken({ id: admin._id });
    const refreshToken = this.authService.createRefreshToken({ id: admin._id });

    return {
      tokens: { accessToken, refreshToken },
      user: { username: admin.username, name: admin.name, type: admin.type },
    };
  }
}

export class RefreshTokenUseCase {
  constructor(private readonly authService: IAuthService) {}

  execute(refreshToken: string): { accessToken: string } {
    if (!refreshToken) {
      throw AppError.unauthorized('Silahkan Login atau Buat Akun');
    }

    const payload = this.authService.verifyRefreshToken(refreshToken);
    const accessToken = this.authService.createAccessToken({ id: payload.id });

    return { accessToken };
  }
}
