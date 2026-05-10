import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createAdminGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { param, wrap } from '../../../../common/helpers';
import { createCategorySchema } from './category.validator';

export function createCategoryHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const adminGuard = createAdminGuard(c.adminRepo);

  // ─── Course Categories ──────────────────────────────────
  router.route('/admin/course_category')
    .post(auth, adminGuard, validate(createCategorySchema), wrap(async (req, res) => {
      const newCategory = await c.createCourseCategory.execute(req.body);
      res.json({ newCategory });
    }))
    .get(wrap(async (_req, res) => {
      const categories = await c.getCourseCategories.execute();
      res.json({ categories });
    }));

  router.route('/admin/course_category/:course_category_id')
    .put(auth, adminGuard, validate(createCategorySchema), wrap(async (req, res) => {
      await c.updateCourseCategory.execute(param(req, 'course_category_id'), req.body.name);
      res.json({ msg: 'Category Updated' });
    }))
    .delete(auth, adminGuard, wrap(async (req, res) => {
      await c.deleteCourseCategory.execute(param(req, 'course_category_id'));
      res.json({ msg: 'Category Deleted' });
    }));

  // ─── Blog Categories ────────────────────────────────────
  router.route('/admin/blog_category')
    .post(auth, adminGuard, validate(createCategorySchema), wrap(async (req, res) => {
      const newCategory = await c.createBlogCategory.execute(req.body);
      res.json({ newCategory });
    }))
    .get(wrap(async (_req, res) => {
      const categories = await c.getBlogCategories.execute();
      res.json({ categories });
    }));

  router.route('/admin/blog_category/:blog_category_id')
    .put(auth, adminGuard, validate(createCategorySchema), wrap(async (req, res) => {
      await c.updateBlogCategory.execute(param(req, 'blog_category_id'), req.body.name);
      res.json({ msg: 'Category Updated' });
    }))
    .delete(auth, adminGuard, wrap(async (req, res) => {
      await c.deleteBlogCategory.execute(param(req, 'blog_category_id'));
      res.json({ msg: 'Category Deleted' });
    }));

  return router;
}
