import { Admin } from '../domain/admin.entity';

export interface IAdminRepository {
  findById(id: string): Promise<Admin | null>;
  findByUsername(username: string): Promise<Admin | null>;
  create(data: Partial<Admin>): Promise<Admin>;
}
