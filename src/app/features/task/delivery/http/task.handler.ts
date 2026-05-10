import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createAdminGuard, createStudentGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { param, wrap } from '../../../../common/helpers';
import { createTaskSchema, submitTaskSchema } from './task.validator';

export function createTaskHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const adminGuard = createAdminGuard(c.adminRepo);
  const studentGuard = createStudentGuard(c.studentRepo);

  router.route('/task/:course_id')
    .post(auth, adminGuard, validate(createTaskSchema), wrap(async (req, res) => {
      await c.createTask.execute(param(req, 'course_id'), req.body);
      res.json({ msg: 'Created a Task.' });
    }))
    .get(wrap(async (req, res) => {
      const tasks = await c.getTasks.execute(param(req, 'course_id'));
      res.json({ tasks });
    }))
    .put(auth, studentGuard, validate(submitTaskSchema), wrap(async (req, res) => {
      await c.submitTask.execute(param(req, 'course_id'), req.user!.id, req.body);
      res.json({ msg: 'Successfully Submitted.' });
    }))
    .patch(auth, wrap(async (req, res) => {
      await c.setScore.execute(req.user!.id, param(req, 'course_id'), req.body.score);
      res.json({ msg: `Score anda: ${req.body.score}` });
    }))
    .delete(auth, adminGuard, wrap(async (req, res) => {
      await c.deleteTask.execute(param(req, 'course_id'));
      res.json({ msg: 'Delete Successfully.' });
    }));

  router.put('/task_update/:task_id', auth, wrap(async (req, res) => {
    await c.updateTask.execute(param(req, 'task_id'), req.body);
    res.json({ msg: 'Task Updated.' });
  }));

  router.put('/mark_upload/:submission_id', auth, wrap(async (req, res) => {
    await c.giveMark.execute(param(req, 'submission_id'), req.body.marks);
    res.json({ msg: 'Mark Uploaded.' });
  }));

  return router;
}
