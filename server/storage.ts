// Reference: Replit Auth and PostgreSQL database integration
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";
import {
  users,
  courses,
  lessons,
  templates,
  servers,
  threads,
  posts,
  enrollments,
  progress,
  type User,
  type UpsertUser,
  type Course,
  type InsertCourse,
  type Lesson,
  type InsertLesson,
  type Template,
  type InsertTemplate,
  type Server,
  type InsertServer,
  type Thread,
  type InsertThread,
  type Post,
  type InsertPost,
  type Enrollment,
  type InsertEnrollment,
  type Progress,
} from "@shared/schema";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Course operations
  getCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  getCourseBySlug(slug: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course>;
  deleteCourse(id: string): Promise<void>;
  
  // Lesson operations
  getLessonsByCourse(courseId: string): Promise<Lesson[]>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;
  updateLesson(id: string, lesson: Partial<InsertLesson>): Promise<Lesson>;
  deleteLesson(id: string): Promise<void>;
  
  // Template operations
  getTemplates(): Promise<Template[]>;
  getTemplate(id: string): Promise<Template | undefined>;
  createTemplate(template: InsertTemplate): Promise<Template>;
  updateTemplate(id: string, template: Partial<InsertTemplate>): Promise<Template>;
  deleteTemplate(id: string): Promise<void>;
  
  // Server operations
  getServersByUser(userId: string): Promise<Server[]>;
  getServer(id: string): Promise<Server | undefined>;
  createServer(server: InsertServer): Promise<Server>;
  updateServer(id: string, server: Partial<InsertServer>): Promise<Server>;
  deleteServer(id: string): Promise<void>;
  
  // Forum operations
  getThreads(): Promise<Thread[]>;
  getThread(id: string): Promise<Thread | undefined>;
  createThread(thread: InsertThread): Promise<Thread>;
  updateThread(id: string, thread: Partial<InsertThread>): Promise<Thread>;
  deleteThread(id: string): Promise<void>;
  
  getPostsByThread(threadId: string): Promise<Post[]>;
  createPost(post: InsertPost): Promise<Post>;
  
  // Enrollment operations
  getEnrollmentsByUser(userId: string): Promise<Enrollment[]>;
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  
  // Progress operations
  getProgressByUserAndCourse(userId: string, courseId: string): Promise<Progress[]>;
  upsertProgress(userId: string, courseId: string, lessonId: string, completed: boolean): Promise<Progress>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Course operations
  async getCourses(): Promise<Course[]> {
    return db.select().from(courses).where(eq(courses.isPublished, true)).orderBy(desc(courses.createdAt));
  }

  async getCourse(id: string): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async getCourseBySlug(slug: string): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.slug, slug));
    return course;
  }

  async createCourse(courseData: InsertCourse): Promise<Course> {
    const [course] = await db.insert(courses).values(courseData).returning();
    return course;
  }

  async updateCourse(id: string, courseData: Partial<InsertCourse>): Promise<Course> {
    const [course] = await db
      .update(courses)
      .set({ ...courseData, updatedAt: new Date() })
      .where(eq(courses.id, id))
      .returning();
    return course;
  }

  async deleteCourse(id: string): Promise<void> {
    await db.delete(courses).where(eq(courses.id, id));
  }

  // Lesson operations
  async getLessonsByCourse(courseId: string): Promise<Lesson[]> {
    return db.select().from(lessons).where(eq(lessons.courseId, courseId)).orderBy(lessons.order);
  }

  async createLesson(lessonData: InsertLesson): Promise<Lesson> {
    const [lesson] = await db.insert(lessons).values(lessonData).returning();
    return lesson;
  }

  async updateLesson(id: string, lessonData: Partial<InsertLesson>): Promise<Lesson> {
    const [lesson] = await db.update(lessons).set(lessonData).where(eq(lessons.id, id)).returning();
    return lesson;
  }

  async deleteLesson(id: string): Promise<void> {
    await db.delete(lessons).where(eq(lessons.id, id));
  }

  // Template operations
  async getTemplates(): Promise<Template[]> {
    return db.select().from(templates).where(eq(templates.status, "approved")).orderBy(desc(templates.createdAt));
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    const [template] = await db.select().from(templates).where(eq(templates.id, id));
    return template;
  }

  async createTemplate(templateData: InsertTemplate): Promise<Template> {
    const [template] = await db.insert(templates).values(templateData).returning();
    return template;
  }

  async updateTemplate(id: string, templateData: Partial<InsertTemplate>): Promise<Template> {
    const [template] = await db
      .update(templates)
      .set({ ...templateData, updatedAt: new Date() })
      .where(eq(templates.id, id))
      .returning();
    return template;
  }

  async deleteTemplate(id: string): Promise<void> {
    await db.delete(templates).where(eq(templates.id, id));
  }

  // Server operations
  async getServersByUser(userId: string): Promise<Server[]> {
    return db.select().from(servers).where(eq(servers.userId, userId)).orderBy(desc(servers.createdAt));
  }

  async getServer(id: string): Promise<Server | undefined> {
    const [server] = await db.select().from(servers).where(eq(servers.id, id));
    return server;
  }

  async createServer(serverData: InsertServer): Promise<Server> {
    const [server] = await db.insert(servers).values(serverData).returning();
    return server;
  }

  async updateServer(id: string, serverData: Partial<InsertServer>): Promise<Server> {
    const [server] = await db
      .update(servers)
      .set({ ...serverData, updatedAt: new Date() })
      .where(eq(servers.id, id))
      .returning();
    return server;
  }

  async deleteServer(id: string): Promise<void> {
    await db.delete(servers).where(eq(servers.id, id));
  }

  // Forum operations
  async getThreads(): Promise<Thread[]> {
    return db.select().from(threads).orderBy(desc(threads.isPinned), desc(threads.updatedAt));
  }

  async getThread(id: string): Promise<Thread | undefined> {
    const [thread] = await db.select().from(threads).where(eq(threads.id, id));
    return thread;
  }

  async createThread(threadData: InsertThread): Promise<Thread> {
    const [thread] = await db.insert(threads).values(threadData).returning();
    return thread;
  }

  async updateThread(id: string, threadData: Partial<InsertThread>): Promise<Thread> {
    const [thread] = await db
      .update(threads)
      .set({ ...threadData, updatedAt: new Date() })
      .where(eq(threads.id, id))
      .returning();
    return thread;
  }

  async deleteThread(id: string): Promise<void> {
    await db.delete(threads).where(eq(threads.id, id));
  }

  async getPostsByThread(threadId: string): Promise<Post[]> {
    return db.select().from(posts).where(eq(posts.threadId, threadId)).orderBy(posts.createdAt);
  }

  async createPost(postData: InsertPost): Promise<Post> {
    const [post] = await db.insert(posts).values(postData).returning();
    return post;
  }

  // Enrollment operations
  async getEnrollmentsByUser(userId: string): Promise<Enrollment[]> {
    return db.select().from(enrollments).where(eq(enrollments.userId, userId)).orderBy(desc(enrollments.enrolledAt));
  }

  async createEnrollment(enrollmentData: InsertEnrollment): Promise<Enrollment> {
    const [enrollment] = await db.insert(enrollments).values(enrollmentData).returning();
    return enrollment;
  }

  // Progress operations
  async getProgressByUserAndCourse(userId: string, courseId: string): Promise<Progress[]> {
    return db.select().from(progress).where(and(eq(progress.userId, userId), eq(progress.courseId, courseId)));
  }

  async upsertProgress(userId: string, courseId: string, lessonId: string, completed: boolean): Promise<Progress> {
    const existing = await db
      .select()
      .from(progress)
      .where(and(eq(progress.userId, userId), eq(progress.lessonId, lessonId)));

    if (existing.length > 0) {
      const [updated] = await db
        .update(progress)
        .set({
          completed,
          completedAt: completed ? new Date() : null,
          updatedAt: new Date(),
        })
        .where(eq(progress.id, existing[0].id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(progress)
        .values({
          userId,
          courseId,
          lessonId,
          completed,
          completedAt: completed ? new Date() : null,
        })
        .returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();
