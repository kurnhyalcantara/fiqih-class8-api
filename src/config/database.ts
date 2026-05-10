import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../infrastructure/logger/logger';

const dbLogger = logger.child({ module: 'database' });

export async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.MONGO_URI);
    dbLogger.info('database connected');
  } catch (err) {
    dbLogger.fatal({ err }, 'database connection failed');
    process.exit(1);
  }

  mongoose.connection.on('disconnected', () => dbLogger.warn('database disconnected'));
  mongoose.connection.on('reconnected', () => dbLogger.info('database reconnected'));
  mongoose.connection.on('error', (err) => dbLogger.error({ err }, 'database error'));
}
