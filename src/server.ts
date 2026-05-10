import { env } from './config/env';
import { connectDatabase } from './config/database';
import { createApp } from './app';
import { logger } from './infrastructure/logger/logger';

async function bootstrap(): Promise<void> {
  await connectDatabase();

  const app = createApp();
  const port = parseInt(env.PORT, 10);

  const server = app.listen(port, () => {
    logger.info({ port, env: env.NODE_ENV }, 'server started');
  });

  // Graceful shutdown for orchestrators (Docker / k8s send SIGTERM).
  const shutdown = (signal: NodeJS.Signals) => {
    logger.info({ signal }, 'shutdown signal received, closing server');
    server.close((err) => {
      if (err) {
        logger.error({ err }, 'error during server close');
        process.exit(1);
      }
      logger.info('server closed cleanly');
      process.exit(0);
    });
    // Hard-exit fallback if hanging connections prevent close.
    setTimeout(() => process.exit(1), 10_000).unref();
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

// Capture top-level errors with structured logs.
process.on('unhandledRejection', (reason) => {
  logger.fatal({ err: reason }, 'unhandledRejection');
});
process.on('uncaughtException', (err) => {
  logger.fatal({ err }, 'uncaughtException');
  process.exit(1);
});

bootstrap().catch((err) => {
  logger.fatal({ err }, 'failed to start server');
  process.exit(1);
});
