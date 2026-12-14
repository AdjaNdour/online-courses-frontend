import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ZodError } from "zod";
import AppIcon from "../../../components/appIcon";
import Button from "../../../components/button";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get, post, postWithSchema } from "../../api";
import type { UserConnect } from "../../auth/auth.interfaces";
import type { Course, Enrollment } from "../../courses/courses.interfaces";
import {
  courseIdParamsSchema,
  enrollLearnerSchema,
} from "../../courses/coursesSchema";

function DetailsAsideCard({
  course,
  completedLessons,
  totalLessons,
  onEnrolled,
}: {
  course: Course;
  completedLessons: number;
  totalLessons: number;
  onEnrolled: (enrollment: Enrollment) => void;
}) {
  const [learnerEmail, setLearnerEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [enrollmentId, setEnrollmentId] = useState<string | null>(null);
  const [checkingEnrollment, setCheckingEnrollment] = useState(false);
  const [success, setSuccess] = useState("");
  const { error, handleError, clearError } = useApiError();
  const navigate = useNavigate();

  const user: UserConnect | null = JSON.parse(
    localStorage.getItem("user") || "null",
  );
  const canEnrollLearner = user?.role === "admin" || user?.role === "teacher";
  const progress =
    enrollmentId && totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

  useEffect(() => {
    if (user?.role !== "learner" || !localStorage.getItem("access_token")) {
      return;
    }

    let active = true;
    setCheckingEnrollment(true);
    get<Enrollment[]>("enrollments/me")
      .then((response) => {
        if (active) {
          setEnrollmentId(
            response.data.find((enrollment) => enrollment.courseId === course.id)
              ?.id ?? null,
          );
        }
      })
      .catch(handleError)
      .finally(() => {
        if (active) setCheckingEnrollment(false);
      });

    return () => {
      active = false;
    };
  }, [course.id, handleError, user?.role]);

  async function enrollCourse() {
    if (!user) {
      navigate("/login");
      return;
    }

    if (loading || checkingEnrollment) return;

    setLoading(true);
    setSuccess("");
    clearError();

    try {
      const { courseId } = courseIdParamsSchema.parse({
        courseId: course.id,
      });
      const courseEndpoint = `courses/${encodeURIComponent(courseId)}`;

      if (user.role === "learner") {
        const response = await post<Enrollment>(
          {},
          `${courseEndpoint}/enroll`,
        );
        setEnrollmentId(response.data.id);
        onEnrolled(response.data);
        setSuccess("Vous êtes inscrit à ce cours.");
      } else if (canEnrollLearner) {
        const learner = await get<{
          id: string;
          name: string;
          email: string;
        }>(`users/lookup?email=${encodeURIComponent(learnerEmail.trim())}`);
        await postWithSchema<unknown>(
          { learnerId: learner.data.id },
          `${courseEndpoint}/enrollments`,
          enrollLearnerSchema,
        );
        setSuccess(`${learner.data.name} a été inscrit à ce cours.`);
        setLearnerEmail("");
      } else {
        navigate("/login");
      }
    } catch (error) {
      if (error instanceof ZodError) {
        handleError(
          new Error(
            error.issues[0]?.message ??
              "Les informations d’inscription sont invalides.",
          ),
        );
      } else {
        handleError(error);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="xl:sticky xl:top-7">
      <div className="overflow-hidden rounded-[22px] border border-[#eee7e9] bg-white shadow-sm">
        <div className="relative grid h-[175px] place-items-center overflow-hidden bg-[#E8D5DA]">
          {course.photo && (
            <img
              src={course.photo}
              alt={course.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute size-40 rounded-full border border-[#76243E]/20"></div>
          <div className="absolute size-28 rounded-full border border-[#D98DA3]/35"></div>
          <div className="relative grid size-[45px] rotate-[-1deg] place-items-center rounded-[8px] bg-gradient-to-br from-[#76243E] to-[#4A1025] text-4xl text-white shadow-xl">
            <AppIcon name="pencil" className="size-5" />
          </div>

          <span className="absolute bottom-4 right-5 rounded-full bg-[#FFF8FA]/90 px-3 py-1 text-[10px] font-bold text-[#76243E]">
            FORMATION EN LIGNE
          </span>
        </div>

        <div className="p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9b8d92]">
            Votre formation
          </p>
          <h2 className="mb-5 mt-2 text-lg font-black leading-snug">
            {course.title}
          </h2>

          {success ? (
            <p
              className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              role="status"
            >
              <>
                {success}
                {enrollmentId && (
                  <a
                    href="#programme"
                    className="mt-2 block font-bold text-emerald-900 underline"
                  >
                    Continuer le cours
                  </a>
                )}
              </>
            </p>
          ) : user?.role === "learner" && enrollmentId ? (
            <a
              href="#programme"
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#76243E] px-5 text-sm font-bold text-white no-underline transition hover:bg-[#8b2c4b]"
            >
              Continuer le cours
            </a>
          ) : user?.role === "learner" ? (
            <div className="mt-3">
              <Button
                libelle={
                  checkingEnrollment
                    ? "Vérification..."
                    : loading
                      ? "Inscription..."
                      : "S’inscrire"
                }
                event={enrollCourse}
              />
            </div>
          ) : canEnrollLearner ? (
            <div className="mt-3 space-y-3">
              <label
                className="block text-xs font-semibold text-[#6f6267]"
                htmlFor="learner-email"
              >
                E-mail de l’étudiant
              </label>
              <input
                id="learner-email"
                type="email"
                autoComplete="email"
                value={learnerEmail}
                onChange={(event) => {
                  setLearnerEmail(event.target.value);
                  clearError();
                }}
                placeholder="etudiant@exemple.com"
                className="w-full rounded-xl border border-[#eee7e9] px-3 py-2 text-sm outline-none focus:border-[#76243E]"
              />
              <button
                type="button"
                disabled={loading || !learnerEmail.trim()}
                onClick={() => void enrollCourse()}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#76243E] px-5 text-sm font-bold text-white transition hover:bg-[#8b2c4b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Recherche et inscription..." : "Inscrire l’étudiant"}
              </button>
            </div>
          ) : (
            <Button
              libelle="Se connecter pour s’inscrire"
              event={() => navigate("/login")}
            />
          )}

          <div className="mt-4">
            <ErrorMessage message={error} />
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#8d8388]">Leçons</span>
              <strong>{totalLessons}</strong>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#8d8388]">Nombre de Modules</span>
              <strong>{course.modules.length}</strong>
            </div>
            {user?.role === "learner" && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#8d8388]">Progression</span>
                <strong className="text-[#76243E]">{progress}%</strong>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-xl bg-[#f8f5f6] p-4">
            <p className="text-xs font-bold text-[#76243E]">
              Besoin de motivation ?
            </p>
            <p className="mt-1 text-xs leading-5 text-[#91868b]">
              Avancez à votre rythme. Même une petite leçon par jour fait la
              différence.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default DetailsAsideCard;
