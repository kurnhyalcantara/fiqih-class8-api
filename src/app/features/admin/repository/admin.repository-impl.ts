import { Admin } from '../domain/admin.entity';
import { IAdminRepository } from './admin.repository';
import { AdminModel } from './admin.model';

export class MongoAdminRepository implements IAdminRepository {
  async findById(id: string): Promise<Admin | null> {
    return AdminModel.findById(id).lean<Admin>();
  }

  async findByUsername(username: string): Promise<Admin | null> {
    return AdminModel.findOne({ username }).lean<Admin>();
  }

  async create(data: Partial<Admin>): Promise<Admin> {
    const doc = await AdminModel.create(data);
    return doc.toObject() as Admin;
  }
}
