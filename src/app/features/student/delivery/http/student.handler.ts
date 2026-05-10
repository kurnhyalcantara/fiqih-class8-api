import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createStudentGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { param, wrap } from '../../../../common/helpers';
import { updateStudentProfileSchema, updatePasswordSchema } from './student.validator';

export function createStudentHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const studentGuard = createStudentGuard(c.studentRepo);

  router.get('/student/profile', auth, studentGuard, wrap(async (req, res) => {
    const student = await c.getStudentProfile.execute(req.user!.id);
    res.json({ student });
  }));

  router.put('/student/profile/update_data/:user_id', auth, studentGuard, validate(updateStudentProfileSchema), wrap(async (req, res) => {
    await c.updateStudentProfile.execute(param(req, 'user_id'), req.body);
    res.json({ msg: 'Data user telah diperbarui' });
  }));

  router.put('/student/profile/update_password/:user_id', auth, studentGuard, validate(updatePasswordSchema), wrap(async (req, res) => {
    await c.updateStudentPassword.execute(param(req, 'user_id'), req.body);
    res.json({ msg: 'Password berhasil diubah' });
  }));

  return router;
}
