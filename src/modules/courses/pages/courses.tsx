import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get } from "../../api";
import { Course, CourseDataShow, Enrollment } from "../courses.interfaces";
import CardArticle from "../components/cardArtricle.component";
import SectionFiltre from "../components/sectionFiltre";
import SectionBas from "../components/sectionBas";

function getRole(): string | null {
  try {
    return JSON.parse(localStorage.getItem("user") || "null")?.role ?? null;
  } catch {
    return null;
  }
}

function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [progressByCourse, setProgressByCourse] = useState<
    Record<string, { completedLessons: number; totalLessons: number }>
  >({});
  const { error, handleError, clearError } = useApiError();
  const [coursesFiltered, setCoursesFiltered] = useState<Course[]>([]);
  const role = getRole();

  function onSearch(value: string) {
    const val = value.trim().toLocaleLowerCase();
    setCoursesFiltered(
      courses.filter((cours) =>
        cours.title.toLowerCase().includes(val),
      ),
    );
  }
  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      clearError();
      try {
        if (role === "learner") {
          const response = await get<Enrollment[]>("enrollments/me");
          const enrolled = response.data.flatMap((enrollment) =>
            enrollment.course ? [enrollment.course] : [],
          );
          setProgressByCourse(
            Object.fromEntries(
              response.data.flatMap((enrollment) => {
                if (!enrollment.course) return [];
                const lessonIds = new Set(
                  enrollment.course.modules.flatMap((module) =>
                    module.lessons.map((lesson) => lesson.id),
                  ),
                );
                const completedIds = new Set(
                  enrollment.progresses
                    .filter(
                      (progress) =>
                        progress.completed &&
                        lessonIds.has(progress.lessonId),
                    )
                    .map((progress) => progress.lessonId),
                );
                return [
                  [
                    enrollment.course.id,
                    {
                      completedLessons: completedIds.size,
                      totalLessons: lessonIds.size,
                    },
                  ],
                ];
              }),
            ),
          );
          setCourses(enrolled);
          setCoursesFiltered(enrolled);
          return;
        }

        if (role === "teacher") {
          const response = await get<Course[] | CourseDataShow>(
            "courses/myCourses?page=1&per_page=100",
          );
          const teacherCourses = Array.isArray(response.data)
            ? response.data
            : response.data.courses;
          setCourses(teacherCourses);
          setCoursesFiltered(teacherCourses);
          return;
        }

        const response = await get<CourseDataShow>("courses");
        setCourses(response.data.courses);
        setCoursesFiltered(response.data.courses);
      } catch (error) {
        handleError(error);
      } finally {
        setLoading(false);
      }
    };

    void loadDashboard();
  }, [clearError, handleError, role]);

  return (
    <div className="themed-workspace p-8">
      <div className="mx-auto w-full max-w-[1430px]">
        {!localStorage.getItem("access_token") && (
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-[#76243E] no-underline transition hover:text-[#4A1025] hover:underline"
          >
            <AppIcon name="arrow-right" className="size-4 rotate-180" />
            Retour à l’accueil
          </Link>
        )}
        <section id="mes-cours" aria-labelledby="courses-title">
          {/* <SearchInput /> */}
          <label className="flex h-[38px] min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-[#ebe8e8] bg-white px-3 text-[#938b8f] max-sm:h-9">
            <svg
              className="size-[15px] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="m16 16 4.2 4.2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="sr-only">Rechercher parmi mes cours</span>
            <input
              onChange={(e) => onSearch(e.target.value)}
              id="courseSearch"
              type="search"
              placeholder="Rechercher un cours..."
              className="w-full min-w-0 border-0 bg-transparent text-[11px] text-[#171518] outline-none placeholder:text-[#aaa2a5] max-sm:text-[10px]"
            />
          </label>
          <div className="mb-5 mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] mt-2 font-extrabold uppercase tracking-[1.7px] text-[#76243E]">
                Votre espace d’apprentissage
              </p>
              <h2
                id="courses-title"
                className="mt-1 font-serif text-2xl font-semibold tracking-tight"
              >
                {role === "teacher"
                  ? "Vos cours en préparation"
                  : "Reprenez votre apprentissage"}
              </h2>
              <p className="mt-1 text-xs text-[#827c80]">
                Vos cours en cours, prêts quand vous l’êtes.
              </p>
            </div>
          </div>
          {/* <SectionFiltre /> */}
          <ErrorMessage message={error} />
          <div
            className="grid grid-cols-3 gap-3.5 max-lg:grid-cols-2 max-sm:grid-cols-1"
            id="courseGrid"
            aria-live="polite"
          >
            {loading ? (
              <p className="col-span-full rounded-2xl border border-[#eee8eb] bg-[#fbf9fa] p-6 text-sm text-[#827c80]">
                Chargement de vos cours...
              </p>
            ) : coursesFiltered.length > 0 ? (
              coursesFiltered.map((cours) => (
                <CardArticle
                  key={cours.id}
                  course={cours}
                  progress={progressByCourse[cours.id]}
                />
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-[#e9dfe3] bg-[#fbf9fa] p-8 text-center">
                <p className="text-sm font-bold text-[#30252a]">
                  {courses.length === 0
                    ? role === "teacher"
                      ? "Vous n’avez pas encore créé de cours."
                      : "Vous n’êtes inscrit à aucun cours pour le moment."
                    : "Aucun cours ne correspond à votre recherche."}
                </p>
                {courses.length === 0 && (
                  <Link
                    className="mt-4 inline-flex rounded-full bg-[#76243E] px-4 py-2 text-xs font-bold text-white no-underline hover:bg-[#8b2c4b]"
                    to={role === "teacher" ? "/teacher/courses" : "/catalogue"}
                  >
                    {role === "teacher" ? "Créer un cours" : "Explorer le catalogue"}
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>

        <SectionBas />
      </div>
    </div>
  );
}

export default Courses;
