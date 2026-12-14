import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get } from "../../api";
import { Course, Enrollment } from "../../courses/courses.interfaces";
import DetailsHeaderSection from "../components/detailsHeaderSection";
import CourseProgressCard from "../../courses/components/courseProgressCard";
import DetailsModuleCard from "../components/detailsModuleCard";
import DetailsAsideCard from "../components/detailsAsideCard";
import DetailsFooterSection from "../components/detailsFooterSection";
import CourseLives from "../../live/components/courseLives";

type LiveUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "teacher" | "learner";
};

function DetailsCourse() {
  const { id } = useParams();

  const [course, setCourse] = useState<Course | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(
    new Set(),
  );
  const [loading, setLoading] = useState(false);
  const { error, handleError, clearError } = useApiError();
  let userRole: LiveUser["role"] | undefined;
  try {
    userRole = (
      JSON.parse(localStorage.getItem("user") || "null") as LiveUser | null
    )?.role;
  } catch {
    userRole = undefined;
  }

  useEffect(() => {
    async function getDetails() {
      try {
        setLoading(true);
        clearError();
        setCourse(null);

        if (!id) {
          throw new Error("Identifiant du cours introuvable.");
        }

        const response = await get<Course>(`courses/${id}`);
        setCourse(response.data);
        const courseLessonIds = new Set(
          response.data.modules.flatMap((module) =>
            module.lessons.map((lesson) => lesson.id),
          ),
        );
        const user = JSON.parse(
          localStorage.getItem("user") || "null",
        ) as LiveUser | null;
        if (user?.role === "learner" && localStorage.getItem("access_token")) {
          const enrollments = await get<Enrollment[]>("enrollments/me");
          const ownEnrollment =
            enrollments.data.find((item) => item.courseId === id) ?? null;
          setEnrollment(ownEnrollment);
          setCompletedLessons(
            new Set(
              ownEnrollment?.progresses
                .filter(
                  (progress) =>
                    progress.completed && courseLessonIds.has(progress.lessonId),
                )
                .map((progress) => progress.lessonId) ?? [],
            ),
          );
        }
      } catch (error) {
        handleError(error);
      } finally {
        setLoading(false);
      }
    }

    getDetails();
  }, [clearError, handleError, id]);

  if (loading) {
    return <p>Chargement du cours...</p>;
  }

  if (error) {
    return (
      <ErrorMessage message={`Impossible de charger le cours : ${error}`} />
    );
  }

  if (!course) {
    return <p>Cours introuvable...</p>;
  }

  const totalLessons = new Set(
    course.modules.flatMap((module) =>
      module.lessons.map((lesson) => lesson.id),
    ),
  ).size;

  return (
    <main className="themed-workspace min-h-screen px-4 py-8 text-[#151215] md:px-8 lg:px-10">
      <div className="mx-auto mb-7 flex max-w-[1400px] items-center gap-2 text-sm">
        <a href="/" className="text-[#91868b] hover:text-[#76243E]">
          Mes formations
        </a>
        <span className="text-[#c9bec2]">/</span>
        <span className="font-semibold text-[#76243E]">Détails du cours</span>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-7 xl:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <DetailsHeaderSection {...course} />
          {userRole === "learner" && (
            <CourseProgressCard
              totalLessons={totalLessons}
              completedLessons={completedLessons.size}
              enrolled={Boolean(enrollment)}
            />
          )}

          <section className="mt-8">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#9b8b91]">
                  Le parcours pédagogique
                </p>
                <h2 className="mt-1 text-2xl font-black">Programme du cours</h2>
              </div>
              <span className="text-xs font-semibold text-[#8d8186]">
                {course.modules.reduce(
                  (count, module) => count + module.lessons.length,
                  0,
                )}{" "}
                leçons
              </span>
            </div>

            <div className="space-y-3" id="programme">
              {course.modules.map((module) => (
                <DetailsModuleCard
                  key={module.id}
                  module={module}
                  courseId={course.id}
                  completedLessons={completedLessons}
                />
              ))}
            </div>
          </section>
          <CourseLives course={course} isEnrolled={Boolean(enrollment)} />
          <DetailsFooterSection />
        </div>

        <DetailsAsideCard
          course={course}
          completedLessons={completedLessons.size}
          totalLessons={totalLessons}
          onEnrolled={setEnrollment}
        />
      </div>
    </main>
  );
}

export default DetailsCourse;
