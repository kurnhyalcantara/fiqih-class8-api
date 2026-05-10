/**
 * HTTP request logger built on `pino-http`.
 *
 * Features:
 * - Per-request child logger accessible as `req.log` (and `req.id`).
 * - Auto-generated UUID correlation id, propagated via the `X-Request-Id`
 *   header (incoming honored, outgoing always set).
 * - Status-aware log levels: 5xx → error, 4xx → warn, others → info.
 *   Health checks demoted to debug to keep production logs clean.
 * - Lean serializers (only fields useful for ops + debugging).
 */

import { randomUUID } from 'crypto';
import { IncomingMessage, ServerResponse } from 'http';
import pinoHttp, { Options } from 'pino-http';
import { stdSerializers } from 'pino';
import { logger } from '../../infrastructure/logger/logger';

const HEALTH_PATHS = new Set<string>(['/api/all/course']);

const options: Options = {
  logger,

  genReqId: (req, res) => {
    const incoming =
      (req.headers['x-request-id'] as string | undefined) ??
      (req.headers['x-correlation-id'] as string | undefined);
    const id = incoming && incoming.trim() !== '' ? incoming : randomUUID();
    res.setHeader('X-Request-Id', id);
    return id;
  },

  customLogLevel: (req: IncomingMessage, res: ServerResponse, err?: Error) => {
    if (err || res.statusCode >= 500) return 'error';
    if (res.statusCode >= 400) return 'warn';
    if (req.url && HEALTH_PATHS.has(req.url.split('?')[0])) return 'debug';
    return 'info';
  },

  customSuccessMessage: (req, res) =>
    `${req.method} ${req.url} → ${res.statusCode}`,
  customErrorMessage: (req, res, err) =>
    `${req.method} ${req.url} → ${res.statusCode} (${err.message})`,

  serializers: {
    req(req) {
      return {
        id: req.id,
        method: req.method,
        url: req.url,
        remoteAddress: req.remoteAddress,
        userAgent: req.headers?.['user-agent'],
      };
    },
    res(res) {
      return { statusCode: res.statusCode };
    },
    err: stdSerializers.err,
  },
};

export const requestLogger = pinoHttp(options);
