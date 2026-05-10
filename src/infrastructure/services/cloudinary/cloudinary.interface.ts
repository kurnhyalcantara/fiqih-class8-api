export interface UploadResult {
  url: string;
  public_id: string;
}

export interface IFileUploadService {
  upload(filePath: string, folder: string): Promise<UploadResult>;
  destroy(publicId: string): Promise<void>;
}
