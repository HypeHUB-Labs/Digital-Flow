import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  BookOpen, 
  Clock, 
  Star, 
  CheckCircle, 
  PlayCircle,
  Lock,
  TrendingUp,
} from "lucide-react";
import { useRoute } from "wouter";

export default function CourseDetail() {
  const [, params] = useRoute("/course/:slug");
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || !isAuthenticated) {
    return null;
  }

  // Mock course data
  const course = {
    title: "n8n Fundamentals",
    description: "Learn the basics of automation with n8n from scratch. This comprehensive course covers everything you need to know to start building powerful automations.",
    level: "beginner",
    duration: 240,
    lessons: 12,
    students: 1234,
    rating: 4.8,
    price: 0,
    isEnrolled: true,
    progress: 42,
  };

  const lessons = [
    { id: "1", title: "Introduction to n8n", duration: 15, completed: true },
    { id: "2", title: "Setting Up Your First Workflow", duration: 20, completed: true },
    { id: "3", title: "Understanding Nodes", duration: 25, completed: true },
    { id: "4", title: "Working with Data", duration: 30, completed: true },
    { id: "5", title: "Connecting Services", duration: 22, completed: true },
    { id: "6", title: "Error Handling Basics", duration: 18, completed: false },
    { id: "7", title: "Scheduling Workflows", duration: 20, completed: false },
    { id: "8", title: "Testing and Debugging", duration: 25, completed: false },
    { id: "9", title: "Advanced Triggers", duration: 28, completed: false },
    { id: "10", title: "Building Complex Logic", duration: 30, completed: false },
    { id: "11", title: "Best Practices", duration: 22, completed: false },
    { id: "12", title: "Final Project", duration: 35, completed: false },
  ];

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Course Header */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge data-testid="badge-level">{course.level}</Badge>
                {course.price === 0 && <Badge variant="secondary">Free</Badge>}
              </div>
              <h1 className="text-4xl font-bold mb-4" data-testid="text-course-title">
                {course.title}
              </h1>
              <p className="text-lg text-muted-foreground">
                {course.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{Math.floor(course.duration / 60)}h {course.duration % 60}m</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <span>{course.lessons} lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span>{course.rating} ({course.students.toLocaleString()} students)</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span>{course.progress}% complete</span>
              </div>
            </div>

            {course.isEnrolled && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Your Progress</span>
                  <span className="text-muted-foreground">{course.progress}%</span>
                </div>
                <Progress value={course.progress} data-testid="progress-course" />
              </div>
            )}
          </div>

          <Card>
            <CardHeader>
              <div className="aspect-video rounded-lg bg-muted mb-4 flex items-center justify-center">
                <PlayCircle className="h-16 w-16 text-muted-foreground" />
              </div>
              {!course.isEnrolled ? (
                <Button className="w-full" size="lg" data-testid="button-enroll">
                  {course.price === 0 ? "Enroll for Free" : `Enroll for $${(course.price / 100).toFixed(0)}`}
                </Button>
              ) : (
                <Button className="w-full" size="lg" data-testid="button-continue">
                  Continue Learning
                </Button>
              )}
            </CardHeader>
          </Card>
        </div>

        <Separator />

        {/* Course Content */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Course Content</h2>
          <Card>
            <CardContent className="p-0">
              {lessons.map((lesson, index) => (
                <div key={lesson.id}>
                  <div
                    className={`flex items-center gap-4 p-4 hover-elevate ${
                      !course.isEnrolled && index > 2 ? "opacity-50" : "cursor-pointer"
                    }`}
                    data-testid={`lesson-${lesson.id}`}
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted flex-shrink-0">
                      {lesson.completed ? (
                        <CheckCircle className="h-5 w-5 text-primary" />
                      ) : !course.isEnrolled && index > 2 ? (
                        <Lock className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <PlayCircle className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">
                        {index + 1}. {lesson.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {lesson.duration} minutes
                      </p>
                    </div>
                    {lesson.completed && (
                      <Badge variant="secondary">Completed</Badge>
                    )}
                  </div>
                  {index < lessons.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
