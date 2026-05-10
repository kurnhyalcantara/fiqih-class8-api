export interface CreateJobDto {
  title: string;
  designation: string;
  company: string;
  salaryFrom: string;
  salaryTo?: string;
  dateFrom: string;
  dateTo?: string;
}

export interface UpdateJobDto {
  title: string;
  designation: string;
  company: string;
  salaryFrom: string;
  salaryTo?: string;
  dateFrom: string;
  dateTo?: string;
}
