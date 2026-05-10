import { Router } from 'express';
import { Container } from './container';

import { createAuthHandler } from './app/features/auth/delivery/http/auth.handler';
import { createStudentHandler } from './app/features/student/delivery/http/student.handler';
import { createCourseHandler } from './app/features/course/delivery/http/course.handler';
import { createLessonHandler } from './app/features/lesson/delivery/http/lesson.handler';
import { createTaskHandler } from './app/features/task/delivery/http/task.handler';
import { createBlogHandler } from './app/features/blog/delivery/http/blog.handler';
import { createCategoryHandler } from './app/features/category/delivery/http/category.handler';
import { createJobHandler } from './app/features/job/delivery/http/job.handler';
import { createUploadHandler } from './app/features/upload/delivery/http/upload.handler';

export function createRouter(c: Container): Router {
  const router = Router();

  router.use(createAuthHandler(c));
  router.use(createStudentHandler(c));
  router.use(createCourseHandler(c));
  router.use(createLessonHandler(c));
  router.use(createTaskHandler(c));
  router.use(createBlogHandler(c));
  router.use(createCategoryHandler(c));
  router.use(createJobHandler(c));
  router.use(createUploadHandler(c));

  return router;
}
