import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createAdminGuard, createStudentGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { wrap } from '../../../../common/helpers';
import { registerStudentSchema, loginStudentSchema, registerAdminSchema, loginAdminSchema } from './auth.validator';

export function createAuthHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const adminGuard = createAdminGuard(c.adminRepo);

  // ─── Student Auth ───────────────────────────────────────
  router.post('/student/register', validate(registerStudentSchema), wrap(async (req, res) => {
    const result = await c.registerStudent.execute(req.body);
    res.cookie('refreshToken', result.tokens.refreshToken, { secure: true, sameSite: 'none', httpOnly: true });
    res.json({ accessToken: result.tokens.accessToken, user: result.user });
  }));

  router.post('/student/login', validate(loginStudentSchema), wrap(async (req, res) => {
    const result = await c.loginStudent.execute(req.body);
    res.cookie('refreshToken', result.tokens.refreshToken, { secure: true, sameSite: 'none', httpOnly: true });
    res.json({ accessToken: result.tokens.accessToken, user: result.user });
  }));

  router.get('/refresh_token', wrap(async (req, res) => {
    const rfToken = req.cookies.refreshToken;
    const result = c.refreshToken.execute(rfToken);
    res.json(result);
  }));

  router.get('/logout', (_req, res) => {
    res.clearCookie('refreshToken', { httpOnly: true, expires: new Date(0), secure: true, sameSite: 'none' });
    res.json({ msg: 'Anda telah logout' });
  });

  // ─── Admin Auth ─────────────────────────────────────────
  router.post('/admin/register', validate(registerAdminSchema), wrap(async (req, res) => {
    const result = await c.registerAdmin.execute(req.body);
    res.cookie('refreshToken', result.tokens.refreshToken, { secure: true, sameSite: 'none', httpOnly: true });
    res.json({ accessToken: result.tokens.accessToken, user: result.user });
  }));

  router.post('/admin/login', validate(loginAdminSchema), wrap(async (req, res) => {
    const result = await c.loginAdmin.execute(req.body);
    res.cookie('refreshToken', result.tokens.refreshToken, { secure: true, sameSite: 'none', httpOnly: true });
    res.json({ accessToken: result.tokens.accessToken, user: result.user });
  }));

  router.get('/admin/refresh_token', wrap(async (req, res) => {
    const rfToken = req.cookies.refreshToken;
    const result = c.refreshToken.execute(rfToken);
    res.json(result);
  }));

  router.get('/admin/logout', (_req, res) => {
    res.clearCookie('refreshToken', { httpOnly: true, expires: new Date(0), secure: true, sameSite: 'none' });
    res.json({ msg: 'Logged Out' });
  });

  router.get('/admin/profile', auth, adminGuard, wrap(async (req, res) => {
    const admin = await c.adminRepo.findById(req.user!.id);
    if (admin) {
      const { password: _, ...profile } = admin;
      res.json({ admin: profile });
    }
  }));

  return router;
}
