import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppIcon, { type AppIconName } from "../../../components/appIcon";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get } from "../../api";
import type { Enrollment } from "../../courses/courses.interfaces";

type UserRole = "admin" | "teacher" | "learner";

interface DashboardUser {
  name: string;
  role: UserRole;
}

interface StaffSummary {
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  totalStudents: number;
  totalEnrollments: number;
  totalLives: number;
  upcomingLives: number;
}

interface LearnerSummary {
  totalCourses: number;
  completedCourses: number;
  completedLessons: number;
  averageProgress: number;
}

interface DashboardCard {
  label: string;
  value: number | string;
  helper: string;
  icon: AppIconName;
}

function getUser(): DashboardUser | null {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (
      user &&
      typeof user.name === "string" &&
      ["admin", "teacher", "learner"].includes(user.role)
    ) {
      return user as DashboardUser;
    }
    return null;
  } catch {
    return null;
  }
}

function summarizeLearner(enrollments: Enrollment[]): LearnerSummary {
  const progressByCourse = enrollments.map((enrollment) => {
    const lessons =
      enrollment.course?.modules.flatMap((module) => module.lessons) ?? [];
    const completed = enrollment.progresses.filter(
      (progress) => progress.completed,
    ).length;
    const progress =
      lessons.length === 0
        ? 0
        : Math.min(100, Math.round((completed / lessons.length) * 100));
    return { lessonCount: lessons.length, completed, progress };
  });
  const coursesWithLessons = progressByCourse.filter(
    (course) => course.lessonCount > 0,
  );

  return {
    totalCourses: enrollments.length,
    completedCourses: coursesWithLessons.filter(
      (course) => course.progress === 100,
    ).length,
    completedLessons: progressByCourse.reduce(
      (total, course) => total + course.completed,
      0,
    ),
    averageProgress:
      coursesWithLessons.length === 0
        ? 0
        : Math.round(
            coursesWithLessons.reduce(
              (total, course) => total + course.progress,
              0,
            ) / coursesWithLessons.length,
          ),
  };
}

function Dashboard() {
  const user = getUser();
  const [staffSummary, setStaffSummary] = useState<StaffSummary | null>(null);
  const [learnerSummary, setLearnerSummary] =
    useState<LearnerSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const { error, handleError, clearError } = useApiError();

  useEffect(() => {
    let active = true;
    async function loadSummary() {
      setLoading(true);
      clearError();
      try {
        if (user?.role === "teacher" || user?.role === "admin") {
          const response = await get<StaffSummary>("courses/dashboard/summary");
          if (active) setStaffSummary(response.data);
        } else {
          const response = await get<Enrollment[]>("enrollments/me");
          if (active) setLearnerSummary(summarizeLearner(response.data));
        }
      } catch (loadError) {
        if (active) handleError(loadError);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadSummary();
    return () => {
      active = false;
    };
  }, [clearError, handleError, user?.role]);

  const isTeacher = user?.role === "teacher";
  const isStaff = isTeacher || user?.role === "admin";
  const cards: DashboardCard[] = staffSummary
    ? [
        {
          label: "Cours créés",
          value: staffSummary.totalCourses,
          helper: `${staffSummary.publishedCourses} publiés · ${staffSummary.draftCourses} brouillons`,
          icon: "book",
        },
        {
          label: "Étudiants accompagnés",
          value: staffSummary.totalStudents,
          helper: "Apprenants inscrits à vos cours",
          icon: "users",
        },
        {
          label: "Inscriptions",
          value: staffSummary.totalEnrollments,
          helper: "Inscriptions sur l’ensemble des cours",
          icon: "chart",
        },
        {
          label: "Lives à venir",
          value: staffSummary.upcomingLives,
          helper: `${staffSummary.totalLives} lives planifiés au total`,
          icon: "video",
        },
      ]
    : learnerSummary
      ? [
          {
            label: "Cours suivis",
            value: learnerSummary.totalCourses,
            helper: "Formations accessibles dans votre espace",
            icon: "book",
          },
          {
            label: "Cours terminés",
            value: learnerSummary.completedCourses,
            helper: "Formations terminées à 100 %",
            icon: "check",
          },
          {
            label: "Leçons validées",
            value: learnerSummary.completedLessons,
            helper: "Votre progression enregistrée",
            icon: "chart",
          },
          {
            label: "Progression moyenne",
            value: `${learnerSummary.averageProgress}%`,
            helper: "Sur vos cours avec des leçons",
            icon: "video",
          },
        ]
      : [];

  return (
    <main className="themed-workspace min-h-[calc(100vh-7rem)]">
      <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#76243E] via-[#4A1025] to-[#171518] px-7 py-8 text-white shadow-xl md:px-10 md:py-10">
        <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 right-1/4 size-72 rounded-full bg-white/[0.04] blur-2xl" />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-[#E8A6B7]">
              Tableau de bord
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
              Bonjour{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#E8D5DA]">
              {isStaff
                ? "Retrouvez ici les chiffres clés de vos cours et de votre communauté."
                : "Suivez votre progression et reprenez facilement vos formations."}
            </p>
          </div>
          <Link
            to={isTeacher ? "/teacher/courses" : "/courses"}
            className="inline-flex min-h-11 items-center rounded-full bg-[#171518] px-5 text-xs font-bold text-white no-underline transition hover:bg-black"
          >
            {isTeacher
              ? "Gérer mes cours"
              : user?.role === "admin"
                ? "Voir les formations"
                : "Reprendre mes cours"}
          </Link>
        </div>
      </section>

      <div className="mb-5 mt-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#9b8b91]">
            Vue d’ensemble
          </p>
          <h2 className="mt-1 text-xl font-black text-[#171518]">
            Les chiffres de votre espace
          </h2>
        </div>
        <span className="text-xs text-[#827c80]">
          {isStaff ? "Mis à jour en temps réel" : "Votre activité d’apprentissage"}
        </span>
      </div>

      <ErrorMessage message={error} />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="workspace-soft h-36 animate-pulse rounded-2xl border"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <article
              key={card.label}
              className="workspace-card rounded-2xl border p-5 shadow-[0_10px_30px_-24px_rgba(33,22,27,.45)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-semibold text-[#827c80]">
                  {card.label}
                </span>
                <span className="grid size-9 place-items-center rounded-xl bg-[#FCE8EF] text-base font-bold text-[#76243E]">
                  <AppIcon name={card.icon} className="size-5" />
                </span>
              </div>
              <p className="mt-4 text-3xl font-black tracking-tight text-[#171518]">
                {card.value}
              </p>
              <p className="mt-2 text-[10px] leading-4 text-[#91868b]">
                {card.helper}
              </p>
            </article>
          ))}
        </div>
      )}

      <section className="mt-7 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <article className="workspace-card rounded-2xl border p-6">
          <p className="text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#9b8b91]">
            Accès rapide
          </p>
          <h2 className="mt-1 text-lg font-black text-[#171518]">
            Que souhaitez-vous faire ?
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/courses"
              className="rounded-full bg-[#76243E] px-4 py-2.5 text-xs font-bold text-white no-underline transition hover:bg-[#8b2c4b]"
            >
              Voir mes cours
            </Link>
            {isTeacher ? (
              <Link
                to="/teacher/courses"
                className="rounded-full border border-[#e9dfe3] px-4 py-2.5 text-xs font-bold text-[#76243E] no-underline transition hover:bg-[#FCE8EF]"
              >
                Créer ou modifier un cours
              </Link>
            ) : user?.role === "learner" ? (
              <Link
                to="/catalogue"
                className="rounded-full border border-[#e9dfe3] px-4 py-2.5 text-xs font-bold text-[#76243E] no-underline transition hover:bg-[#FCE8EF]"
              >
                Explorer le catalogue
              </Link>
            ) : (
              <Link
                to="/courses"
                className="rounded-full border border-[#e9dfe3] px-4 py-2.5 text-xs font-bold text-[#76243E] no-underline transition hover:bg-[#FCE8EF]"
              >
                Voir les formations
              </Link>
            )}
          </div>
        </article>
        <article className="workspace-soft rounded-2xl border p-6">
          <p className="text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#9b8b91]">
            Espace de formation
          </p>
          <h2 className="mt-1 text-lg font-black text-[#171518]">
            Apprendre, transmettre, progresser.
          </h2>
          <p className="mt-2 text-xs leading-5 text-[#827c80]">
            Vos cours, vos apprenants et vos séances en direct sont accessibles
            depuis le menu de navigation.
          </p>
        </article>
      </section>
    </main>
  );
}

export default Dashboard;
