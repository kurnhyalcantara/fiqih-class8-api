import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import { IFileUploadService, UploadResult } from './cloudinary.interface';
import { AppError } from '../../../shared/errors/AppError';

export class CloudinaryService implements IFileUploadService {
  constructor(cloudName: string, apiKey: string, apiSecret: string) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });
  }

  async upload(filePath: string, folder: string): Promise<UploadResult> {
    try {
      const result = await cloudinary.uploader.upload(filePath, { folder });
      this.removeTmp(filePath);
      return { url: result.secure_url, public_id: result.public_id };
    } catch (error) {
      this.removeTmp(filePath);
      throw AppError.internal('Failed to upload file');
    }
  }

  async destroy(publicId: string): Promise<void> {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch {
      throw AppError.internal('Failed to delete file');
    }
  }

  private removeTmp(path: string): void {
    fs.unlink(path, () => {});
  }
}
