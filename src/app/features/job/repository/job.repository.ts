import { Job } from '../domain/job.entity';
import { PaginationOptions, PaginatedResult } from '../../../common/types';

export interface IJobRepository {
  findAll(options: PaginationOptions): Promise<PaginatedResult<Job>>;
  findById(id: string): Promise<Job | null>;
  create(data: Partial<Job>): Promise<Job>;
  updateById(id: string, data: Partial<Job>): Promise<Job | null>;
  deleteById(id: string): Promise<void>;
}
