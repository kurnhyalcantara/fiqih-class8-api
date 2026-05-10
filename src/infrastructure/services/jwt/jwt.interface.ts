export interface JwtPayload {
  id: string;
}

export interface IAuthService {
  createAccessToken(payload: JwtPayload): string;
  createRefreshToken(payload: JwtPayload): string;
  verifyAccessToken(token: string): JwtPayload;
  verifyRefreshToken(token: string): JwtPayload;
}
