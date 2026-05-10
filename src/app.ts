import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import { createContainer } from './container';
import { createRouter } from './routes';
import { errorHandler } from './app/middlewares/error-handler';
import { requestLogger } from './app/middlewares/request-logger';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  // Trust the first proxy hop so `req.ip` reflects the real client when
  // running behind a load balancer / ingress (common in enterprise deploys).
  app.set('trust proxy', 1);

  // ─── Global Middleware ──────────────────────────────────
  // Request logger MUST be first so every downstream log inherits req.id.
  app.use(requestLogger);
  app.use(express.json());
  app.use(cookieParser());
  app.use(
    cors({
      origin: [
        'http://localhost:3000',
        'https://fikih-mtsbontouse.web.app',
      ],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    }),
  );
  app.use(fileUpload({ useTempFiles: true }));

  // ─── Dependency Injection ──────────────────────────────
  const container = createContainer();

  // ─── Routes ─────────────────────────────────────────────
  app.use('/api', createRouter(container));

  // ─── Error Handler (must be last) ──────────────────────
  app.use(errorHandler);

  return app;
}
