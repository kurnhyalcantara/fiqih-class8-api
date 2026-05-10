import { Router } from 'express';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { createAdminGuard, createStudentGuard } from '../../../../middlewares/authorize';
import { validate } from '../../../../middlewares/validate';
import { param, wrap } from '../../../../common/helpers';
import { createCourseSchema, updateCourseSchema, reviewCourseSchema } from './course.validator';

export function createCourseHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);
  const adminGuard = createAdminGuard(c.adminRepo);
  const studentGuard = createStudentGuard(c.studentRepo);

  router.post('/course', auth, adminGuard, validate(createCourseSchema), wrap(async (req, res) => {
    const course = await c.createCourse.execute(req.user!.id, req.body);
    res.json({ msg: 'Created a Course.', course });
  }));

  router.get('/course', auth, adminGuard, wrap(async (req, res) => {
    const courses = await c.getAdminCourses.execute(req.user!.id);
    res.json(courses);
  }));

  router.get('/all_course', wrap(async (req, res) => {
    const result = await c.getCourses.execute(req.query as any);
    res.json({ status: 'success', result: result.data.length, courses: result.data });
  }));

  router.get('/all/course', wrap(async (_req, res) => {
    const result = await c.getAllCourses.execute();
    res.json({ status: 'success', result: result.data.length, courses: result.data });
  }));

  router.route('/course_details/:course_id')
    .get(wrap(async (req, res) => {
      const result = await c.getCourseDetails.execute(param(req, 'course_id'));
      res.json(result);
    }))
    .put(auth, adminGuard, validate(updateCourseSchema), wrap(async (req, res) => {
      await c.updateCourse.execute(param(req, 'course_id'), req.body);
      res.json({ msg: 'Course is Updated.' });
    }))
    .delete(auth, adminGuard, wrap(async (req, res) => {
      await c.deleteCourse.execute(param(req, 'course_id'));
      res.json({ msg: 'Course is Deleted' });
    }));

  router.put('/course/review/:course_id', auth, studentGuard, validate(reviewCourseSchema), wrap(async (req, res) => {
    await c.reviewCourse.execute(param(req, 'course_id'), req.user!.id, req.body);
    res.json({ msg: 'Successfully Commented.' });
  }));

  router.patch('/course/enroll/:course_id', auth, studentGuard, wrap(async (req, res) => {
    await c.enrollCourse.execute(param(req, 'course_id'), req.user!.id, req.body);
    res.json({ msg: 'Enrolled' });
  }));

  return router;
}
