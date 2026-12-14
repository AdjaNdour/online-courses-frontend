import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AppIcon from "../../../components/appIcon";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get, put } from "../../api";
import type { Course, Enrollment } from "../../courses/courses.interfaces";

type CurrentUser = {
  role: "admin" | "teacher" | "learner";
};

function LessonPage() {
  const { courseId, lessonId } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [savingProgress, setSavingProgress] = useState(false);
  const { error, handleError, clearError } = useApiError();

  let user: CurrentUser | null = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null") as
      | CurrentUser
      | null;
  } catch {
    user = null;
  }
  const isLearner = user?.role === "learner";

  useEffect(() => {
    let active = true;

    async function loadLesson() {
      try {
        setLoading(true);
        clearError();
        setCourse(null);
        setEnrollment(null);
        setCompleted(false);

        if (!courseId || !lessonId) {
          throw new Error("Identifiant du cours ou de la leçon introuvable.");
        }

        const courseResponse = await get<Course>(`courses/${courseId}`);
        const lessonExists = courseResponse.data.modules.some((module) =>
          module.lessons.some((lesson) => lesson.id === lessonId),
        );
        if (!lessonExists) {
          throw new Error("Cette leçon est introuvable dans ce cours.");
        }

        let ownEnrollment: Enrollment | null = null;
        if (isLearner && localStorage.getItem("access_token")) {
          const enrollments = await get<Enrollment[]>("enrollments/me");
          ownEnrollment =
            enrollments.data.find((item) => item.courseId === courseId) ?? null;
        }

        if (active) {
          setCourse(courseResponse.data);
          setEnrollment(ownEnrollment);
          setCompleted(
            ownEnrollment?.progresses.some(
              (progress) =>
                progress.lessonId === lessonId && progress.completed,
            ) ?? false,
          );
        }
      } catch (loadError) {
        if (active) handleError(loadError);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadLesson();
    return () => {
      active = false;
    };
  }, [clearError, courseId, handleError, isLearner, lessonId]);

  async function markLessonCompleted() {
    if (!enrollment || !lessonId || completed || savingProgress) return;

    setSavingProgress(true);
    clearError();
    try {
      await put(
        { completed: true },
        `enrollments/${enrollment.id}/lessons/${lessonId}/progress`,
      );
      setCompleted(true);
    } catch (progressError) {
      handleError(progressError);
    } finally {
      setSavingProgress(false);
    }
  }

  if (loading) {
    return <p className="p-8">Chargement de la leçon...</p>;
  }

  if (!course) {
    return (
      <main className="themed-workspace min-h-screen p-8">
        <ErrorMessage
          message={
            error ? `Impossible de charger la leçon : ${error}` : "Leçon introuvable."
          }
        />
      </main>
    );
  }

  const module = course.modules.find((item) =>
    item.lessons.some((lesson) => lesson.id === lessonId),
  );
  const lesson = module?.lessons.find((item) => item.id === lessonId);

  if (!module || !lesson) {
    return <p className="p-8">Leçon introuvable.</p>;
  }

  return (
    <main className="themed-workspace min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto max-w-4xl">
        <nav className="mb-7 flex flex-wrap items-center gap-2 text-sm">
          <Link
            to={`/course/${encodeURIComponent(course.id)}`}
            className="text-[#91868b] no-underline hover:text-[#76243E]"
          >
            {course.title}
          </Link>
          <span className="text-[#c9bec2]">/</span>
          <span className="text-[#91868b]">{module.title}</span>
          <span className="text-[#c9bec2]">/</span>
          <span className="font-semibold text-[#76243E]">{lesson.title}</span>
        </nav>

        <article className="workspace-card overflow-hidden rounded-[24px] border border-[#eee7e9] shadow-sm">
          <header className="bg-gradient-to-br from-[#76243E] via-[#4A1025] to-[#171518] px-6 py-9 text-white md:px-10">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#E8D5DA]">
              Module {module.position} · Leçon {lesson.position}
            </p>
            <h1 className="mt-3 text-3xl font-black leading-tight">
              {lesson.title}
            </h1>
            <p className="mt-3 text-sm text-[#E8D5DA]">{course.title}</p>
          </header>

          <div className="min-h-64 px-6 py-8 text-sm leading-8 text-[#51484c] md:px-10 md:py-10">
            {lesson.content?.trim() ? (
              <div className="whitespace-pre-wrap break-words">
                {lesson.content}
              </div>
            ) : (
              <p className="italic text-[#91868b]">
                Aucun contenu n’a encore été ajouté à cette leçon.
              </p>
            )}
          </div>

          {isLearner && (
            <footer className="workspace-soft border-t px-6 py-6 md:px-10">
              {enrollment ? (
                <button
                  type="button"
                  onClick={() => void markLessonCompleted()}
                  disabled={completed || savingProgress}
                  className={`inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-sm font-bold transition disabled:cursor-not-allowed md:w-auto ${
                    completed
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-[#76243E] text-white hover:bg-[#8b2c4b] disabled:opacity-60"
                  }`}
                >
                  {completed
                    ? (
                      <>
                        <AppIcon name="check" className="mr-2 size-4" />
                        Leçon terminée
                      </>
                    )
                    : savingProgress
                      ? "Enregistrement..."
                      : "Marquer la leçon comme terminée"}
                </button>
              ) : (
                <p className="text-sm text-[#766a6f]">
                  Inscrivez-vous au cours pour enregistrer votre progression.
                </p>
              )}
              {error && (
                <div className="mt-3">
                  <ErrorMessage message={error} />
                </div>
              )}
            </footer>
          )}
        </article>
      </div>
    </main>
  );
}

export default LessonPage;
