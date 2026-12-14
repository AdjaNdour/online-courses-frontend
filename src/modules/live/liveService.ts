import { get } from "../api";
import type { UserConnect } from "../auth/auth.interfaces";
import type {
  Course,
  CourseDataShow,
  Enrollment,
} from "../courses/courses.interfaces";
import type { LiveSession, PlatformLiveItem } from "./lives.interfaces";

// Lit l'utilisateur connecté depuis le localStorage sans planter si le JSON est invalide
export function getCurrentUser(): UserConnect | null {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserConnect> | null;
    if (
      parsed &&
      typeof parsed.id === "string" &&
      typeof parsed.name === "string" &&
      typeof parsed.role === "string"
    ) {
      return parsed as UserConnect;
    }
    return null;
  } catch {
    return null;
  }
}

// Formate une date ISO en heure/date lisible en français
export function formatLiveDate(value: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

// Récupère tous les cours visibles sur la plateforme (et les cours du prof s'il est prof)
async function loadAllCourses(user: UserConnect | null): Promise<Course[]> {
  const courseMap = new Map<string, Course>();

  const firstPage = await get<CourseDataShow>("courses?page=1");
  for (const course of firstPage.data.courses) {
    courseMap.set(course.id, course);
  }

  const totalPages = firstPage.data.pagination?.total_page ?? 1;
  if (totalPages > 1) {
    const pages = await Promise.allSettled(
      Array.from({ length: totalPages - 1 }, (_, index) =>
        get<CourseDataShow>(`courses?page=${index + 2}`),
      ),
    );
    for (const result of pages) {
      if (result.status === "fulfilled") {
        for (const course of result.value.data.courses) {
          courseMap.set(course.id, course);
        }
      }
    }
  }

  if (user?.role === "teacher") {
    try {
      const myCoursesRes = await get<Course[] | CourseDataShow>(
        "courses/myCourses?page=1&per_page=100",
      );
      const list = Array.isArray(myCoursesRes.data)
        ? myCoursesRes.data
        : myCoursesRes.data.courses;
      for (const course of list) {
        courseMap.set(course.id, course);
      }
    } catch {
      // On garde les cours publics déjà chargés si myCourses échoue
    }
  }

  return Array.from(courseMap.values());
}

// Récupère les IDs des cours auxquels l'apprenant est inscrit
export async function loadEnrolledCourseIds(): Promise<Set<string>> {
  const user = getCurrentUser();
  if (user?.role !== "learner" || !localStorage.getItem("access_token")) {
    return new Set();
  }
  const response = await get<Enrollment[]>("enrollments/me");
  return new Set(response.data.map((enrollment) => enrollment.courseId));
}

// Récupère tous les lives de la plateforme pour tous les cours
export async function loadPlatformLives(): Promise<PlatformLiveItem[]> {
  const user = getCurrentUser();
  const [courses, enrolledIds] = await Promise.all([
    loadAllCourses(user),
    loadEnrolledCourseIds().catch(() => new Set<string>()),
  ]);

  const liveResponses = await Promise.allSettled(
    courses.map(async (course) => {
      const response = await get<LiveSession[]>(`courses/${course.id}/lives`);
      return { course, sessions: response.data };
    }),
  );

  const items: PlatformLiveItem[] = [];
  for (const result of liveResponses) {
    if (result.status !== "fulfilled") continue;
    const { course, sessions } = result.value;
    for (const session of sessions) {
      if (session.status === "ended") continue;
      items.push({
        session,
        course,
        isEnrolled: enrolledIds.has(course.id),
        isCreator:
          user?.role === "teacher" &&
          (course.teacher_id === user.id || session.teacherId === user.id),
      });
    }
  }

  // On affiche d'abord les lives en direct, puis les programmés par date
  return items.sort((a, b) => {
    if (a.session.status === "live" && b.session.status !== "live") return -1;
    if (a.session.status !== "live" && b.session.status === "live") return 1;
    return (
      new Date(a.session.scheduledAt).getTime() -
      new Date(b.session.scheduledAt).getTime()
    );
  });
}

// Extrait le slug d'un lien d'invitation Google Meet ou d'un code saisi
export function extractLiveJoinTarget(rawInput: string): {
  type: "invite" | "course-live" | "unknown";
  path: string;
} {
  const value = rawInput.trim();
  if (!value) return { type: "unknown", path: "" };

  // Si l'utilisateur colle une URL complète de la plateforme
  try {
    if (value.startsWith("http://") || value.startsWith("https://")) {
      const url = new URL(value);
      if (url.pathname.startsWith("/live/join/")) {
        return { type: "invite", path: url.pathname };
      }
      if (url.pathname.includes("/live/")) {
        return { type: "course-live", path: url.pathname };
      }
    }
  } catch {
    // Pas une URL valide, on traite comme un code/slug
  }

  if (value.startsWith("/live/join/")) {
    return { type: "invite", path: value };
  }

  // Sinon on considère que c'est le code (slug) d'invitation
  return {
    type: "invite",
    path: `/live/join/${encodeURIComponent(value)}`,
  };
}
