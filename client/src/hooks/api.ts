import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { 
  Course, 
  Template, 
  Server, 
  Thread, 
  Enrollment,
  InsertCourse,
  InsertTemplate,
  InsertServer,
  InsertThread,
  InsertEnrollment,
} from "@shared/schema";

// Course hooks
export function useCourses() {
  return useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });
}

export function useCourse(id: string) {
  return useQuery<Course>({
    queryKey: ["/api/courses", id],
  });
}

export function useCourseBySlug(slug: string) {
  return useQuery<Course>({
    queryKey: ["/api/courses/slug", slug],
  });
}

export function useCreateCourse() {
  return useMutation({
    mutationFn: async (course: InsertCourse) =>
      apiRequest("/api/courses", { method: "POST", body: JSON.stringify(course) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/courses"] });
    },
  });
}

// Template hooks
export function useTemplates() {
  return useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });
}

export function useTemplate(id: string) {
  return useQuery<Template>({
    queryKey: ["/api/templates", id],
  });
}

export function useCreateTemplate() {
  return useMutation({
    mutationFn: async (template: InsertTemplate) =>
      apiRequest("/api/templates", { method: "POST", body: JSON.stringify(template) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
    },
  });
}

// Server hooks
export function useServers() {
  return useQuery<Server[]>({
    queryKey: ["/api/servers"],
  });
}

export function useCreateServer() {
  return useMutation({
    mutationFn: async (server: InsertServer) =>
      apiRequest("/api/servers", { method: "POST", body: JSON.stringify(server) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/servers"] });
    },
  });
}

export function useUpdateServer() {
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertServer> }) =>
      apiRequest(`/api/servers/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/servers"] });
    },
  });
}

export function useDeleteServer() {
  return useMutation({
    mutationFn: async (id: string) =>
      apiRequest(`/api/servers/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/servers"] });
    },
  });
}

// Forum hooks
export function useThreads() {
  return useQuery<Thread[]>({
    queryKey: ["/api/threads"],
  });
}

export function useCreateThread() {
  return useMutation({
    mutationFn: async (thread: InsertThread) =>
      apiRequest("/api/threads", { method: "POST", body: JSON.stringify(thread) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/threads"] });
    },
  });
}

// Enrollment hooks
export function useEnrollments() {
  return useQuery<Enrollment[]>({
    queryKey: ["/api/enrollments"],
  });
}

export function useCreateEnrollment() {
  return useMutation({
    mutationFn: async (enrollment: InsertEnrollment) =>
      apiRequest("/api/enrollments", { method: "POST", body: JSON.stringify(enrollment) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/enrollments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/courses"] });
    },
  });
}
