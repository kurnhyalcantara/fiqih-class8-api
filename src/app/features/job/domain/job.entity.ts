export interface Job {
  _id: string;
  title: string;
  designation: string;
  company: string;
  dateFrom: string;
  dateTo: string;
  salaryFrom: string;
  salaryTo: string;
  applied: JobSeeker[];
  createdAt: Date;
  updatedAt: Date;
}

export interface JobSeeker {
  _id?: string;
  name: string;
  email: string;
  cv?: {
    data: Buffer;
    contentType: string;
  };
  createdAt?: Date;
}
