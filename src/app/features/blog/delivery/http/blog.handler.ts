import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createAdminGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { param, wrap } from '../../../../common/helpers';
import { createBlogSchema } from './blog.validator';

export function createBlogHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const adminGuard = createAdminGuard(c.adminRepo);

  router.route('/admin/blog')
    .post(auth, adminGuard, validate(createBlogSchema), wrap(async (req, res) => {
      await c.createBlog.execute(req.body);
      res.json({ msg: 'Created a Blog' });
    }))
    .get(wrap(async (req, res) => {
      const result = await c.getBlogs.execute(req.query as any);
      res.json({ status: 'success', result: result.data.length, blogs: result.data });
    }));

  router.route('/admin/blog/:blog_id')
    .put(auth, adminGuard, validate(createBlogSchema), wrap(async (req, res) => {
      await c.updateBlog.execute(param(req, 'blog_id'), req.body);
      res.json({ msg: 'Blog is Updated' });
    }))
    .delete(auth, adminGuard, wrap(async (req, res) => {
      await c.deleteBlog.execute(param(req, 'blog_id'));
      res.json({ msg: 'Blog is Deleted' });
    }));

  return router;
}
