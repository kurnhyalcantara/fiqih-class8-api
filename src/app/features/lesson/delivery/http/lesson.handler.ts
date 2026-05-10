import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createAdminGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { param, wrap } from '../../../../common/helpers';
import { createLessonSchema } from './lesson.validator';

export function createLessonHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const adminGuard = createAdminGuard(c.adminRepo);

  router.route('/lesson/:course_id')
    .post(auth, adminGuard, validate(createLessonSchema), wrap(async (req, res) => {
      await c.createLesson.execute(param(req, 'course_id'), req.body);
      res.json({ msg: 'Created a Lesson.' });
    }))
    .get(wrap(async (req, res) => {
      const lesson = await c.getLesson.execute(param(req, 'course_id'));
      res.json({ lesson });
    }));

  router.put('/lesson/:lesson_id', auth, wrap(async (req, res) => {
    await c.updateLesson.execute(param(req, 'lesson_id'), req.body);
    res.json({ msg: 'Lesson Updated.' });
  }));

  router.delete('/lesson_details/:lesson_id', auth, adminGuard, wrap(async (req, res) => {
    await c.deleteLesson.execute(param(req, 'lesson_id'));
    res.json({ msg: 'Lesson is Deleted' });
  }));

  return router;
}
