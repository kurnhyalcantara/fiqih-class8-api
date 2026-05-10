import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../shared/errors/AppError';
import { logger as rootLogger } from '../../infrastructure/logger/logger';

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  // Use the per-request child logger (with req.id) when available; fall back to root.
  const log = (req as Request & { log?: typeof rootLogger }).log ?? rootLogger;

  if (err instanceof AppError) {
    log.warn({ err, statusCode: err.statusCode }, 'handled application error');
    res.status(err.statusCode).json({ msg: err.message });
    return;
  }

  log.error({ err }, 'unhandled error');
  res.status(500).json({ msg: 'Internal Server Error' });
}
