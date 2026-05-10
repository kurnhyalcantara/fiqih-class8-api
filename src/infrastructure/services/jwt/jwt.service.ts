import jwt from 'jsonwebtoken';
import { IAuthService, JwtPayload } from './jwt.interface';
import { AppError } from '../../../shared/errors/AppError';

export class JwtService implements IAuthService {
  constructor(
    private readonly accessSecret: string,
    private readonly refreshSecret: string,
  ) {}

  createAccessToken(payload: JwtPayload): string {
    return jwt.sign(payload, this.accessSecret, { expiresIn: '1d' });
  }

  createRefreshToken(payload: JwtPayload): string {
    return jwt.sign(payload, this.refreshSecret, { expiresIn: '7d' });
  }

  verifyAccessToken(token: string): JwtPayload {
    try {
      return jwt.verify(token, this.accessSecret) as JwtPayload;
    } catch {
      throw AppError.unauthorized('Invalid Authentication');
    }
  }

  verifyRefreshToken(token: string): JwtPayload {
    try {
      return jwt.verify(token, this.refreshSecret) as JwtPayload;
    } catch {
      throw AppError.unauthorized('Invalid Authentication');
    }
  }
}
