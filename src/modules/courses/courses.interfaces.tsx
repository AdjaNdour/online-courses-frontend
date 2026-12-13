import { User } from "../auth/auth.interfaces";
import { CourseEtat } from "./coursesEtat";

export interface Lesson {
  id: string;
  title: string;
  content: string | null;
  position: number;
  module_id: string;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date | null;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  position: number;
  courseId: string;
  createdAt: Date;
  updatedAt: Date;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  photo: string | null;
  description: string | null;
  category: string;
  status: CourseEtat;
  teacher: User | null;
  teacher_id: string;
  modules: Module[];
  created_at: Date;
  updated_at: Date;
}
export interface CourseDataShow {
  courses: Course[];
  pagination: {
    count: number;
    page: number;
    per_page: number;
    total_page: number;
  };
}

export interface Enrollment {
  id: string;
  courseId: string;
  learnerId: string;
  course?: Course;
  progresses: Array<{
    id: string;
    enrollmentId: string;
    lessonId: string;
    completed: boolean;
    completedAt: Date | null;
  }>;
}
