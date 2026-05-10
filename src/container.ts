import { env } from './config/env';

// ─── Repository Implementations ───────────────────────────
import { MongoStudentRepository } from './app/features/student/repository/student.repository-impl';
import { MongoAdminRepository } from './app/features/admin/repository/admin.repository-impl';
import { MongoCourseRepository } from './app/features/course/repository/course.repository-impl';
import { MongoLessonRepository } from './app/features/lesson/repository/lesson.repository-impl';
import { MongoTaskRepository } from './app/features/task/repository/task.repository-impl';
import { MongoBlogRepository } from './app/features/blog/repository/blog.repository-impl';
import { MongoCategoryRepository } from './app/features/category/repository/category.repository-impl';
import { MongoJobRepository } from './app/features/job/repository/job.repository-impl';
import { CourseCategoryModel, BlogCategoryModel } from './app/features/category/repository/category.model';

// ─── Infrastructure Services ──────────────────────────────
import { JwtService } from './infrastructure/services/jwt/jwt.service';
import { BcryptHashService } from './infrastructure/services/hash/hash.service';
import { CloudinaryService } from './infrastructure/services/cloudinary/cloudinary.service';

// ─── Feature Use Cases ────────────────────────────────────
import { RegisterStudentUseCase, LoginStudentUseCase, RegisterAdminUseCase, LoginAdminUseCase, RefreshTokenUseCase } from './app/features/auth/usecase/auth.use-case';
import { GetStudentProfileUseCase, UpdateStudentProfileUseCase, UpdateStudentPasswordUseCase } from './app/features/student/usecase/student.use-case';
import { CreateCourseUseCase, GetCoursesUseCase, GetAllCoursesUseCase, GetCourseDetailsUseCase, UpdateCourseUseCase, DeleteCourseUseCase, ReviewCourseUseCase, EnrollCourseUseCase, GetAdminCoursesUseCase } from './app/features/course/usecase/course.use-case';
import { GetLessonUseCase, CreateLessonUseCase, UpdateLessonUseCase, DeleteLessonUseCase } from './app/features/lesson/usecase/lesson.use-case';
import { GetTasksUseCase, GetSingleTaskUseCase, CreateTaskUseCase, UpdateTaskUseCase, DeleteTaskUseCase, SubmitTaskUseCase, SetScoreUseCase, GiveMarkUseCase } from './app/features/task/usecase/task.use-case';
import { CreateBlogUseCase, GetBlogsUseCase, UpdateBlogUseCase, DeleteBlogUseCase } from './app/features/blog/usecase/blog.use-case';
import { GetCategoriesUseCase, CreateCategoryUseCase, UpdateCategoryUseCase, DeleteCategoryUseCase } from './app/features/category/usecase/category.use-case';
import { CreateJobUseCase, GetJobsUseCase, GetSingleJobUseCase, UpdateJobUseCase, DeleteJobUseCase } from './app/features/job/usecase/job.use-case';
import { UploadFileUseCase, DeleteFileUseCase } from './app/features/upload/usecase/upload.use-case';

// ─── Repository Interfaces (for Container type) ──────────
import { IStudentRepository } from './app/features/student/repository/student.repository';
import { IAdminRepository } from './app/features/admin/repository/admin.repository';
import { IAuthService } from './infrastructure/services/jwt/jwt.interface';

export interface Container {
  // Services
  authService: IAuthService;
  hashService: BcryptHashService;
  fileService: CloudinaryService;

  // Repositories
  studentRepo: IStudentRepository;
  adminRepo: IAdminRepository;
  courseRepo: MongoCourseRepository;
  lessonRepo: MongoLessonRepository;
  taskRepo: MongoTaskRepository;
  blogRepo: MongoBlogRepository;
  courseCategoryRepo: MongoCategoryRepository;
  blogCategoryRepo: MongoCategoryRepository;
  jobRepo: MongoJobRepository;

  // Auth
  registerStudent: RegisterStudentUseCase;
  loginStudent: LoginStudentUseCase;
  registerAdmin: RegisterAdminUseCase;
  loginAdmin: LoginAdminUseCase;
  refreshToken: RefreshTokenUseCase;

  // Student
  getStudentProfile: GetStudentProfileUseCase;
  updateStudentProfile: UpdateStudentProfileUseCase;
  updateStudentPassword: UpdateStudentPasswordUseCase;

  // Course
  createCourse: CreateCourseUseCase;
  getCourses: GetCoursesUseCase;
  getAllCourses: GetAllCoursesUseCase;
  getCourseDetails: GetCourseDetailsUseCase;
  updateCourse: UpdateCourseUseCase;
  deleteCourse: DeleteCourseUseCase;
  reviewCourse: ReviewCourseUseCase;
  enrollCourse: EnrollCourseUseCase;
  getAdminCourses: GetAdminCoursesUseCase;

  // Lesson
  getLesson: GetLessonUseCase;
  createLesson: CreateLessonUseCase;
  updateLesson: UpdateLessonUseCase;
  deleteLesson: DeleteLessonUseCase;

  // Task
  getTasks: GetTasksUseCase;
  getSingleTask: GetSingleTaskUseCase;
  createTask: CreateTaskUseCase;
  updateTask: UpdateTaskUseCase;
  deleteTask: DeleteTaskUseCase;
  submitTask: SubmitTaskUseCase;
  setScore: SetScoreUseCase;
  giveMark: GiveMarkUseCase;

  // Blog
  createBlog: CreateBlogUseCase;
  getBlogs: GetBlogsUseCase;
  updateBlog: UpdateBlogUseCase;
  deleteBlog: DeleteBlogUseCase;

  // Category
  getCourseCategories: GetCategoriesUseCase;
  createCourseCategory: CreateCategoryUseCase;
  updateCourseCategory: UpdateCategoryUseCase;
  deleteCourseCategory: DeleteCategoryUseCase;
  getBlogCategories: GetCategoriesUseCase;
  createBlogCategory: CreateCategoryUseCase;
  updateBlogCategory: UpdateCategoryUseCase;
  deleteBlogCategory: DeleteCategoryUseCase;

  // Job
  createJob: CreateJobUseCase;
  getJobs: GetJobsUseCase;
  getSingleJob: GetSingleJobUseCase;
  updateJob: UpdateJobUseCase;
  deleteJob: DeleteJobUseCase;

  // Upload
  uploadFile: UploadFileUseCase;
  deleteFile: DeleteFileUseCase;
}

export function createContainer(): Container {
  // ─── Infrastructure ───────────────────────────────────
  const authService = new JwtService(env.ACCESS_TOKEN_SECRET, env.REFRESH_TOKEN_SECRET);
  const hashService = new BcryptHashService();
  const fileService = new CloudinaryService(env.CLOUD_NAME, env.CLOUD_API_KEY, env.CLOUD_API_SECRET);

  const studentRepo = new MongoStudentRepository();
  const adminRepo = new MongoAdminRepository();
  const courseRepo = new MongoCourseRepository();
  const lessonRepo = new MongoLessonRepository();
  const taskRepo = new MongoTaskRepository();
  const blogRepo = new MongoBlogRepository();
  const courseCategoryRepo = new MongoCategoryRepository(CourseCategoryModel as any);
  const blogCategoryRepo = new MongoCategoryRepository(BlogCategoryModel as any);
  const jobRepo = new MongoJobRepository();

  // ─── Use Cases ────────────────────────────────────────
  return {
    authService,
    hashService,
    fileService,
    studentRepo,
    adminRepo,
    courseRepo,
    lessonRepo,
    taskRepo,
    blogRepo,
    courseCategoryRepo,
    blogCategoryRepo,
    jobRepo,

    // Auth
    registerStudent: new RegisterStudentUseCase(studentRepo, authService, hashService),
    loginStudent: new LoginStudentUseCase(studentRepo, authService, hashService),
    registerAdmin: new RegisterAdminUseCase(adminRepo, authService, hashService),
    loginAdmin: new LoginAdminUseCase(adminRepo, authService, hashService),
    refreshToken: new RefreshTokenUseCase(authService),

    // Student
    getStudentProfile: new GetStudentProfileUseCase(studentRepo),
    updateStudentProfile: new UpdateStudentProfileUseCase(studentRepo),
    updateStudentPassword: new UpdateStudentPasswordUseCase(studentRepo, hashService),

    // Course
    createCourse: new CreateCourseUseCase(courseRepo, adminRepo, hashService),
    getCourses: new GetCoursesUseCase(courseRepo),
    getAllCourses: new GetAllCoursesUseCase(courseRepo),
    getCourseDetails: new GetCourseDetailsUseCase(courseRepo, taskRepo, lessonRepo),
    updateCourse: new UpdateCourseUseCase(courseRepo),
    deleteCourse: new DeleteCourseUseCase(courseRepo),
    reviewCourse: new ReviewCourseUseCase(courseRepo, studentRepo),
    enrollCourse: new EnrollCourseUseCase(courseRepo, studentRepo, hashService),
    getAdminCourses: new GetAdminCoursesUseCase(courseRepo),

    // Lesson
    getLesson: new GetLessonUseCase(lessonRepo, courseRepo),
    createLesson: new CreateLessonUseCase(lessonRepo, courseRepo),
    updateLesson: new UpdateLessonUseCase(lessonRepo),
    deleteLesson: new DeleteLessonUseCase(lessonRepo),

    // Task
    getTasks: new GetTasksUseCase(taskRepo, courseRepo),
    getSingleTask: new GetSingleTaskUseCase(taskRepo),
    createTask: new CreateTaskUseCase(taskRepo, courseRepo),
    updateTask: new UpdateTaskUseCase(taskRepo),
    deleteTask: new DeleteTaskUseCase(taskRepo),
    submitTask: new SubmitTaskUseCase(taskRepo, studentRepo),
    setScore: new SetScoreUseCase(studentRepo),
    giveMark: new GiveMarkUseCase(taskRepo),

    // Blog
    createBlog: new CreateBlogUseCase(blogRepo),
    getBlogs: new GetBlogsUseCase(blogRepo),
    updateBlog: new UpdateBlogUseCase(blogRepo),
    deleteBlog: new DeleteBlogUseCase(blogRepo),

    // Category
    getCourseCategories: new GetCategoriesUseCase(courseCategoryRepo),
    createCourseCategory: new CreateCategoryUseCase(courseCategoryRepo),
    updateCourseCategory: new UpdateCategoryUseCase(courseCategoryRepo),
    deleteCourseCategory: new DeleteCategoryUseCase(courseCategoryRepo),
    getBlogCategories: new GetCategoriesUseCase(blogCategoryRepo),
    createBlogCategory: new CreateCategoryUseCase(blogCategoryRepo),
    updateBlogCategory: new UpdateCategoryUseCase(blogCategoryRepo),
    deleteBlogCategory: new DeleteCategoryUseCase(blogCategoryRepo),

    // Job
    createJob: new CreateJobUseCase(jobRepo),
    getJobs: new GetJobsUseCase(jobRepo),
    getSingleJob: new GetSingleJobUseCase(jobRepo),
    updateJob: new UpdateJobUseCase(jobRepo),
    deleteJob: new DeleteJobUseCase(jobRepo),

    // Upload
    uploadFile: new UploadFileUseCase(fileService),
    deleteFile: new DeleteFileUseCase(fileService),
  };
}
