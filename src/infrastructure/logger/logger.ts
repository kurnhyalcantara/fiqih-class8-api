/**
 * Enterprise-grade root logger built on Pino.
 *
 * Why Pino?
 * - Structured JSON logs by default (12-factor; ship straight to Loki / ELK / Datadog).
 * - Extremely fast (async, low overhead) — won't block the event loop in hot paths.
 * - First-class redaction (PII / secrets never reach disk).
 * - Child loggers with bound context (per-request, per-feature, per-job).
 *
 * Conventions:
 * - Production: JSON to stdout, level=info (overridable via LOG_LEVEL).
 * - Development: pretty-printed via `pino-pretty`, level=debug.
 * - Test: silent (avoid noisy CI).
 * - Always emits ISO-8601 timestamps and a `service` field for log routers.
 */

import pino, { LoggerOptions } from 'pino';
import { env } from '../../config/env';

const isProd = env.NODE_ENV === 'production';
const isTest = env.NODE_ENV === 'test';

const level =
  env.LOG_LEVEL ?? (isTest ? 'silent' : isProd ? 'info' : 'debug');

/**
 * Paths redacted from every log record. Pino redaction uses fast-redact
 * paths — keep them specific to avoid scanning whole objects.
 */
const redactPaths = [
  'req.headers.authorization',
  'req.headers.cookie',
  'req.headers["set-cookie"]',
  'res.headers["set-cookie"]',
  'req.body.password',
  'req.body.rePassword',
  'req.body.oldPassword',
  'req.body.newPassword',
  'req.body.confirmNewPassword',
  'req.body.token',
  '*.password',
  '*.rePassword',
  '*.accessToken',
  '*.refreshToken',
  '*.token',
];

const baseOptions: LoggerOptions = {
  level,
  base: {
    service: 'fiqih-class8-api',
    env: env.NODE_ENV,
    pid: process.pid,
  },
  // ISO timestamps are easier for humans + most log aggregators parse them natively.
  timestamp: pino.stdTimeFunctions.isoTime,
  // Use lowercase level labels (`"level":"info"`) instead of numeric (30).
  formatters: {
    level: (label) => ({ level: label }),
  },
  redact: {
    paths: redactPaths,
    censor: '[REDACTED]',
    remove: false,
  },
  // Hook for OpenTelemetry / async-context: every log line gets the active
  // trace + span IDs when available. Safe no-op when OTel isn't installed.
  mixin() {
    // Lazy-load to avoid hard dependency on @opentelemetry/api.
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const otel = require('@opentelemetry/api');
      const span = otel?.trace?.getActiveSpan?.();
      const ctx = span?.spanContext?.();
      if (ctx?.traceId) {
        return { trace_id: ctx.traceId, span_id: ctx.spanId };
      }
    } catch {
      /* OTel not installed — ignore */
    }
    return {};
  },
};

/**
 * In dev we route through `pino-pretty` for readable, colorized output.
 * In prod we keep raw JSON — let your log shipper handle formatting.
 *
 * `pino-pretty` is a devDependency, so it may not exist in the pruned
 * production image. We probe via `require.resolve` and fall back to JSON
 * silently if it's missing — this keeps the logger safe regardless of
 * how NODE_ENV is configured at runtime.
 */
function resolvePrettyTransport(): ReturnType<typeof pino.transport> | undefined {
  if (isProd || isTest) return undefined;
  try {
    require.resolve('pino-pretty');
  } catch {
    return undefined;
  }
  return pino.transport({
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:HH:MM:ss.l',
      ignore: 'pid,hostname,service,env',
      singleLine: false,
    },
  });
}

const transport = resolvePrettyTransport();

export const logger = transport ? pino(baseOptions, transport) : pino(baseOptions);

export type Logger = typeof logger;
