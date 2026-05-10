import { IFileUploadService, UploadResult } from '../../../../infrastructure/services/cloudinary/cloudinary.interface';
import { AppError } from '../../../../shared/errors/AppError';

const MAX_FILE_SIZE = 5120 * 5120; // ~25MB
const ALLOWED_MIMETYPES = ['image/jpeg', 'image/png'];
const UPLOAD_FOLDER = 'Fikih MTs Bontouse';

export class UploadFileUseCase {
  constructor(private readonly fileService: IFileUploadService) {}

  async execute(file: { size: number; mimetype: string; tempFilePath: string }): Promise<UploadResult> {
    if (!file) {
      throw AppError.badRequest('Tidak ada file yang dipilih');
    }

    if (file.size > MAX_FILE_SIZE) {
      throw AppError.badRequest('Ukuran gambar terlalu besar, harus dibawah 10 MB');
    }

    if (!ALLOWED_MIMETYPES.includes(file.mimetype)) {
      throw AppError.badRequest('Format gambar tidak diizinkan');
    }

    return this.fileService.upload(file.tempFilePath, UPLOAD_FOLDER);
  }
}

export class DeleteFileUseCase {
  constructor(private readonly fileService: IFileUploadService) {}

  async execute(publicId: string): Promise<void> {
    if (!publicId) {
      throw AppError.badRequest('No image is selected.');
    }

    await this.fileService.destroy(publicId);
  }
}
