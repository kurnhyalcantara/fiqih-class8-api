import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createAdminGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { param, wrap } from '../../../../common/helpers';
import { createJobSchema } from './job.validator';

export function createJobHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const adminGuard = createAdminGuard(c.adminRepo);

  router.route('/admin/job')
    .post(auth, adminGuard, validate(createJobSchema), wrap(async (req, res) => {
      await c.createJob.execute(req.body);
      res.json({ msg: 'Created a Job' });
    }))
    .get(wrap(async (req, res) => {
      const result = await c.getJobs.execute(req.query as any);
      res.json({ status: 'success', result: result.data.length, jobs: result.data });
    }));

  router.route('/admin/job/:job_id')
    .get(wrap(async (req, res) => {
      const jobDetails = await c.getSingleJob.execute(param(req, 'job_id'));
      res.json({ jobDetails });
    }))
    .put(auth, adminGuard, validate(createJobSchema), wrap(async (req, res) => {
      await c.updateJob.execute(param(req, 'job_id'), req.body);
      res.json({ msg: 'Job is Updated' });
    }))
    .delete(auth, adminGuard, wrap(async (req, res) => {
      await c.deleteJob.execute(param(req, 'job_id'));
      res.json({ msg: 'Job is Deleted' });
    }));

  return router;
}
