import { Job } from '../domain/job.entity';
import { IJobRepository } from './job.repository';
import { PaginationOptions, PaginatedResult } from '../../../common/types';
import { JobModel } from './job.model';

export class MongoJobRepository implements IJobRepository {
  async findAll(options: PaginationOptions): Promise<PaginatedResult<Job>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      JobModel.find().skip(skip).limit(limit).lean<Job[]>(),
      JobModel.countDocuments(),
    ]);

    return { data, total };
  }

  async findById(id: string): Promise<Job | null> {
    return JobModel.findById(id).lean<Job>();
  }

  async create(data: Partial<Job>): Promise<Job> {
    const doc = await JobModel.create(data);
    return doc.toObject() as Job;
  }

  async updateById(id: string, data: Partial<Job>): Promise<Job | null> {
    return JobModel.findByIdAndUpdate(id, data, { new: true }).lean<Job>();
  }

  async deleteById(id: string): Promise<void> {
    await JobModel.findByIdAndDelete(id);
  }
}
