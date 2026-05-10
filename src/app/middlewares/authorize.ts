import { Request, Response, NextFunction } from 'express';
import { IAdminRepository } from '../features/admin/repository/admin.repository';
import { IStudentRepository } from '../features/student/repository/student.repository';
import { AppError } from '../../shared/errors/AppError';

export function createAdminGuard(adminRepo: IAdminRepository) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    if (!req.user) throw AppError.unauthorized('Invalid Authentication');

    const admin = await adminRepo.findById(req.user.id);
    if (!admin) {
      throw AppError.forbidden('Admin Resources Access Denied');
    }

    next();
  };
}

export function createStudentGuard(studentRepo: IStudentRepository) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    if (!req.user) throw AppError.unauthorized('Invalid Authentication');

    const student = await studentRepo.findById(req.user.id);
    if (!student) {
      throw AppError.forbidden('Student Resources Access Denied');
    }

    next();
  };
}
