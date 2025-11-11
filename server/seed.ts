import { db } from "./db";
import { courses, lessons, templates } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");
  
  // Clear existing data (in reverse order of dependencies)
  console.log("🧹 Clearing existing data...");
  await db.delete(templates);
  await db.delete(lessons);
  await db.delete(courses);
  console.log("✅ Cleared existing data");

  // Seed courses
  const [course1] = await db.insert(courses).values({
    title: "n8n Fundamentals",
    slug: "n8n-fundamentals",
    description: "Master the basics of workflow automation with n8n. Learn nodes, connections, and best practices from scratch.",
    thumbnail: null,
    price: 0,
    level: "beginner",
    duration: 240,
    isPublished: true,
  }).returning();

  const [course2] = await db.insert(courses).values({
    title: "Advanced Automation Patterns",
    slug: "advanced-automation-patterns",
    description: "Deep dive into complex workflows, error handling, and advanced integrations. Build production-ready automations.",
    thumbnail: null,
    price: 4900,
    level: "advanced",
    duration: 360,
    isPublished: true,
  }).returning();

  const [course3] = await db.insert(courses).values({
    title: "API Integration Masterclass",
    slug: "api-integration-masterclass",
    description: "Learn to integrate any API with n8n. From REST to GraphQL, webhooks, and custom authentication.",
    thumbnail: null,
    price: 3900,
    level: "intermediate",
    duration: 300,
    isPublished: true,
  }).returning();

  console.log(`✅ Created ${3} courses`);

  // Seed lessons for course 1
  await db.insert(lessons).values([
    {
      courseId: course1.id,
      title: "Introduction to n8n",
      description: "Learn the fundamentals of n8n automation",
      content: "Welcome to n8n! In this lesson, you'll learn what n8n is and why it's the perfect tool for automation.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      duration: 15,
      order: 1,
    },
    {
      courseId: course1.id,
      title: "Your First Workflow",
      description: "Build your first automation workflow",
      content: "Let's build your first workflow! You'll learn how to connect nodes and process data.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      duration: 20,
      order: 2,
    },
    {
      courseId: course1.id,
      title: "Working with Nodes",
      description: "Master the most commonly used nodes",
      content: "Deep dive into the most commonly used nodes and how to configure them effectively.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      duration: 25,
      order: 3,
    },
  ]);

  // Seed lessons for course 2
  await db.insert(lessons).values([
    {
      courseId: course2.id,
      title: "Error Handling Strategies",
      description: "Make your workflows bulletproof",
      content: "Learn advanced error handling techniques to make your workflows bulletproof.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      duration: 30,
      order: 1,
    },
    {
      courseId: course2.id,
      title: "Complex Data Transformations",
      description: "Advanced data transformation patterns",
      content: "Master advanced data transformation patterns using expressions and functions.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      duration: 35,
      order: 2,
    },
  ]);

  console.log(`✅ Created lessons for courses`);
  console.log("🎉 Database seeded successfully!");
  console.log("\nNote: Templates require a user account. Create templates through the UI after logging in.");
}

seed()
  .catch((error) => {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
