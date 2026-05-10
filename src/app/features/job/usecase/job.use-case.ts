import { Job } from '../domain/job.entity';
import { IJobRepository } from '../repository/job.repository';
import { CreateJobDto, UpdateJobDto } from '../domain/job.dto';
import { PaginationQuery } from '../../../common/types';
import { AppError } from '../../../../shared/errors/AppError';

export class CreateJobUseCase {
  constructor(private readonly jobRepo: IJobRepository) {}

  async execute(dto: CreateJobDto): Promise<void> {
    if (!dto.title || !dto.designation || !dto.company || !dto.salaryFrom || !dto.dateFrom) {
      throw AppError.badRequest('Invalid Job Details.');
    }

    await this.jobRepo.create(dto);
  }
}

export class GetJobsUseCase {
  constructor(private readonly jobRepo: IJobRepository) {}

  async execute(query: PaginationQuery) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 6;
    return this.jobRepo.findAll({ page, limit });
  }
}

export class GetSingleJobUseCase {
  constructor(private readonly jobRepo: IJobRepository) {}

  async execute(jobId: string): Promise<Job> {
    const job = await this.jobRepo.findById(jobId);
    if (!job) {
      throw AppError.notFound('Job not found.');
    }

    return job;
  }
}

export class UpdateJobUseCase {
  constructor(private readonly jobRepo: IJobRepository) {}

  async execute(jobId: string, dto: UpdateJobDto): Promise<void> {
    if (!dto.title || !dto.designation || !dto.company || !dto.salaryFrom || !dto.dateFrom) {
      throw AppError.badRequest('Invalid Job Details.');
    }

    await this.jobRepo.updateById(jobId, dto);
  }
}

export class DeleteJobUseCase {
  constructor(private readonly jobRepo: IJobRepository) {}

  async execute(jobId: string): Promise<void> {
    await this.jobRepo.deleteById(jobId);
  }
}
