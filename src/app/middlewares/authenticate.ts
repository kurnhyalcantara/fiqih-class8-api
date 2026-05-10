import { Request, Response, NextFunction } from 'express';
import { IAuthService } from '../../infrastructure/services/jwt/jwt.interface';
import { AppError } from '../../shared/errors/AppError';

export function createAuthMiddleware(authService: IAuthService) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const token = req.header('Authorization');
    if (!token) {
      throw AppError.unauthorized('Invalid Authentication');
    }

    const payload = authService.verifyAccessToken(token);
    req.user = payload;
    next();
  };
}
