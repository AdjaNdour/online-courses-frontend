import { FormEvent, useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppIcon from "../../../components/appIcon";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get } from "../../api";
import type { Course, CourseDataShow } from "../../courses/courses.interfaces";
import {
  extractLiveJoinTarget,
  formatLiveDate,
  getCurrentUser,
  loadPlatformLives,
} from "../liveService";
import type { PlatformLiveItem } from "../lives.interfaces";

type LiveFilter = "all" | "live" | "scheduled" | "enrolled";

function LivesHub() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const isTeacher = user?.role === "teacher";

  const [lives, setLives] = useState<PlatformLiveItem[]>([]);
  const [teacherCourses, setTeacherCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [filter, setFilter] = useState<LiveFilter>("all");
  const [joinCode, setJoinCode] = useState("");
  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [copiedSessionId, setCopiedSessionId] = useState("");
  const [loading, setLoading] = useState(true);
  const { error, handleError, clearError } = useApiError();

  const refreshLives = useCallback(async () => {
    try {
      clearError();
      const items = await loadPlatformLives();
      setLives(items);
    } catch (loadError) {
      handleError(loadError);
    } finally {
      setLoading(false);
    }
  }, [clearError, handleError]);

  useEffect(() => {
    void refreshLives();

    // Si l'utilisateur est professeur, on charge ses cours pour pouvoir créer un live
    if (isTeacher) {
      get<Course[] | CourseDataShow>("courses/myCourses?page=1&per_page=100")
        .then((response) => {
          const list = Array.isArray(response.data)
            ? response.data
            : response.data.courses;
          setTeacherCourses(list);
          if (list.length > 0) {
            setSelectedCourseId((current) => current || list[0].id);
          }
        })
        .catch(() => {
          // Ignoré ici, le message d'erreur principal suffit
        });
    }

    // Rafraîchit la liste toutes les 15 secondes pour recevoir les nouveaux lives
    const intervalId = window.setInterval(() => {
      void refreshLives();
    }, 15000);

    return () => window.clearInterval(intervalId);
  }, [isTeacher, refreshLives]);

  // Ouvre la pré-salle Google Meet pour démarrer immédiatement ou planifier
  function handleCreateLive(mode: "instant" | "schedule") {
    if (!selectedCourseId) return;
    setCreateMenuOpen(false);
    const suffix = mode === "instant" ? "?mode=instant" : "?mode=schedule";
    navigate(`/course/${selectedCourseId}/live/new${suffix}`);
  }

  // Rejoint un live à partir d'un lien ou d'un code saisi (comme Google Meet)
  function handleJoinByCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = extractLiveJoinTarget(joinCode);
    if (target.type === "unknown") return;
    navigate(target.path);
  }

  // Ouvre un live selon le rôle et l'inscription au cours
  function openLiveItem(item: PlatformLiveItem) {
    if (
      item.isCreator ||
      (item.session.accessType === "enrolled" && item.isEnrolled)
    ) {
      navigate(`/course/${item.course.id}/live/${item.session.id}`, {
        state: { session: item.session },
      });
      return;
    }
    if (item.session.accessType === "enrolled" && !item.isEnrolled) {
      handleError(
        new Error("Ce live est réservé aux apprenants inscrits à ce cours."),
      );
      return;
    }
    navigate(`/live/join/${encodeURIComponent(item.session.slug)}`);
  }

  async function copyLiveLink(item: PlatformLiveItem) {
    const url = `${window.location.origin}/live/join/${encodeURIComponent(item.session.slug)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSessionId(item.session.id);
      window.setTimeout(() => setCopiedSessionId(""), 1800);
    } catch (copyError) {
      handleError(copyError);
    }
  }

  const liveNowCount = lives.filter(
    (item) => item.session.status === "live",
  ).length;
  const scheduledCount = lives.filter(
    (item) => item.session.status === "scheduled",
  ).length;

  const filteredLives = lives.filter((item) => {
    if (filter === "live") return item.session.status === "live";
    if (filter === "scheduled") return item.session.status === "scheduled";
    if (filter === "enrolled") return item.isEnrolled || item.isCreator;
    return true;
  });

  return (
    <main className="themed-workspace min-h-[calc(100vh-7rem)] py-6">
      {/* Bannière principale façon Google Meet */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#76243E] via-[#4A1025] to-[#171518] p-6 text-white shadow-xl md:p-9">
        <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 size-72 rounded-full bg-white/[0.05] blur-2xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[1.8px] text-[#FCE8EF]">
              <span className="size-2 animate-pulse rounded-full bg-[#f04761]" />
              Visioconférence & Lives
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
              Des cours en direct simples, fluides et ouverts à tous.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#E8D5DA]">
              {isTeacher
                ? "Créez un live et choisissez qui peut entrer : tout le monde, les apprenants inscrits ou les personnes que vous acceptez."
                : "Retrouvez les lives de la plateforme. Selon le choix du professeur, entrez directement, demandez son autorisation ou rejoignez avec votre cours inscrit."}
            </p>

            {/* Barre d'actions façon Google Meet */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {isTeacher && (
                <div className="relative flex flex-wrap items-center gap-2">
                  {teacherCourses.length > 0 ? (
                    <>
                      <select
                        aria-label="Choisir le cours pour le live"
                        value={selectedCourseId}
                        onChange={(event) =>
                          setSelectedCourseId(event.target.value)
                        }
                        className="min-h-12 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white outline-none backdrop-blur"
                      >
                        {teacherCourses.map((course) => (
                          <option
                            key={course.id}
                            value={course.id}
                            className="bg-[#171518] text-white"
                          >
                            {course.title}
                          </option>
                        ))}
                      </select>

                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setCreateMenuOpen((open) => !open)}
                          aria-expanded={createMenuOpen}
                          className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-5 text-xs font-extrabold text-[#4A1025] shadow-lg transition hover:bg-[#FCE8EF]"
                        >
                          <svg
                            className="size-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="2" y="6" width="14" height="12" rx="2" />
                            <path d="m16 10 6-3v10l-6-3" />
                          </svg>
                          Créer un live
                          <AppIcon name="arrow-down" className="size-3" />
                        </button>

                        {createMenuOpen && (
                          <div className="absolute bottom-full left-0 z-30 mb-2 w-64 overflow-hidden rounded-2xl border border-[#eee7e9] bg-white p-1.5 text-[#171518] shadow-2xl">
                            <button
                              type="button"
                              onClick={() => handleCreateLive("instant")}
                              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-xs font-bold transition hover:bg-[#FCE8EF] hover:text-[#76243E]"
                            >
                              <span className="grid size-8 place-items-center rounded-lg bg-[#76243E] text-white">
                                <AppIcon name="play" className="size-4" />
                              </span>
                              <span>
                                <span className="block">
                                  Démarrer un live instantané
                                </span>
                                <span className="mt-0.5 block text-[10px] font-normal text-[#827c80]">
                                  Aperçu caméra puis lancement direct
                                </span>
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCreateLive("schedule")}
                              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-xs font-bold transition hover:bg-[#FCE8EF] hover:text-[#76243E]"
                            >
                              <span className="grid size-8 place-items-center rounded-lg bg-[#FCE8EF] text-[#76243E]">
                                <AppIcon name="clock" className="size-4" />
                              </span>
                              <span>
                                <span className="block">Planifier un live</span>
                                <span className="mt-0.5 block text-[10px] font-normal text-[#827c80]">
                                  Choisir une date et une heure
                                </span>
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <Link
                      to="/teacher/courses"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 text-xs font-extrabold text-[#4A1025] no-underline shadow-lg transition hover:bg-[#FCE8EF]"
                    >
                      + Créer un cours pour lancer un live
                    </Link>
                  )}
                </div>
              )}

              <form
                onSubmit={handleJoinByCode}
                className="flex flex-wrap items-center gap-2"
              >
                <input
                  type="text"
                  value={joinCode}
                  onChange={(event) => setJoinCode(event.target.value)}
                  placeholder="Coller un lien ou code d’invitation..."
                  className="min-h-12 w-64 rounded-full border border-white/25 bg-white/10 px-4 text-xs text-white placeholder:text-white/60 outline-none backdrop-blur focus:border-white/60 max-sm:w-full"
                />
                <button
                  type="submit"
                  disabled={!joinCode.trim()}
                  className="min-h-12 rounded-full border border-white/25 bg-black/30 px-5 text-xs font-bold text-white transition hover:bg-black/50 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Rejoindre
                </button>
              </form>
            </div>
          </div>

          {/* Carte résumé */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8D5DA]">
                En direct
              </p>
              <p className="mt-2 text-3xl font-black">{liveNowCount}</p>
              <p className="mt-1 text-[11px] text-white/75">
                {liveNowCount > 1 ? "Séances actives" : "Séance active"}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8D5DA]">
                Programmés
              </p>
              <p className="mt-2 text-3xl font-black">{scheduledCount}</p>
              <p className="mt-1 text-[11px] text-white/75">
                À venir sur la plateforme
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#9b8b91]">
            Diffusion plateforme
          </p>
          <h2 className="mt-1 text-2xl font-black">
            Lives disponibles ({filteredLives.length})
          </h2>
        </div>

        {/* Filtres rapides */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "Tous" },
            { id: "live", label: "En direct" },
            { id: "scheduled", label: "Programmés" },
            ...(!isTeacher
              ? [{ id: "enrolled", label: "Mes cours inscrits" }]
              : []),
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as LiveFilter)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                filter === tab.id
                  ? "bg-[#76243E] text-white shadow-sm"
                  : "workspace-card border text-[#655d61] hover:border-[#D98DA3]"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => void refreshLives()}
            className="workspace-card rounded-full border px-3.5 py-2 text-xs font-semibold transition hover:border-[#76243E]"
            title="Actualiser les lives"
          >
            ↻ Actualiser
          </button>
        </div>
      </div>

      <div className="mt-4">
        <ErrorMessage message={error} />
      </div>

      {loading ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="workspace-soft h-56 animate-pulse rounded-[22px] border"
            />
          ))}
        </div>
      ) : filteredLives.length === 0 ? (
        <div className="workspace-card mt-5 rounded-[24px] border border-dashed p-10 text-center">
          <p className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#FCE8EF] text-2xl text-[#76243E]">
            <AppIcon name="video" className="size-6" />
          </p>
          <h3 className="mt-4 text-lg font-black">
            Aucun live disponible pour le moment
          </h3>
          <p className="workspace-muted mx-auto mt-2 max-w-md text-xs leading-5">
            {isTeacher
              ? "Cliquez sur « Créer un live » ci-dessus pour lancer une séance vidéo avec vos apprenants."
              : "Dès qu’un professeur créera un live sur la plateforme, il apparaîtra automatiquement ici."}
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredLives.map((item) => {
            const isLiveNow = item.session.status === "live";
            const teacherName = item.course.teacher?.name ?? "Professeur";
            const accessBlocked =
              item.session.accessType === "enrolled" &&
              !item.isEnrolled &&
              !item.isCreator;

            return (
              <article
                key={item.session.id}
                className="workspace-card flex flex-col justify-between rounded-[22px] border p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#D98DA3] hover:shadow-lg"
              >
                <div>
                  {/* Badges statut + autorisation */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase ${
                        isLiveNow
                          ? "bg-red-50 text-red-700"
                          : "bg-[#FCE8EF] text-[#76243E]"
                      }`}
                    >
                      {isLiveNow && (
                        <span className="size-2 animate-pulse rounded-full bg-red-600" />
                      )}
                      {isLiveNow ? "En direct" : "Programmé"}
                    </span>

                    {item.isCreator ? (
                      <span className="rounded-full bg-[#171518] px-3 py-1 text-[10px] font-bold text-white">
                        Votre live
                      </span>
                    ) : item.isEnrolled ? (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-800">
                        {item.session.accessType === "private"
                          ? "Accès après autorisation"
                          : "Inscrit · Accès direct"}
                      </span>
                    ) : item.session.accessType === "public" ? (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-800">
                        Accès public
                      </span>
                    ) : item.session.accessType === "enrolled" ? (
                      <span className="rounded-full bg-[#f3eef0] px-3 py-1 text-[10px] font-bold text-[#655d61]">
                        Réservé aux inscrits
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold text-amber-800">
                        Autorisation requise
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wide text-[#76243E]">
                    {item.course.title}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-base font-black leading-snug">
                    {item.session.title}
                  </h3>
                  <p className="workspace-muted mt-2 line-clamp-3 text-xs leading-5">
                    {item.session.description}
                  </p>

                  <div className="workspace-muted mt-4 space-y-1.5 text-xs">
                    <p className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-full bg-[#76243E] text-[10px] font-extrabold text-white">
                        {teacherName.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="font-semibold">{teacherName}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <AppIcon name="clock" className="size-3.5" />
                      {formatLiveDate(item.session.scheduledAt)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--workspace-border)] pt-4">
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/course/${item.course.id}`}
                      className="text-[11px] font-bold text-[#76243E] no-underline hover:underline"
                    >
                      Voir le cours
                    </Link>
                    <button
                      type="button"
                      onClick={() => void copyLiveLink(item)}
                      className="text-[11px] font-semibold text-[#655d61] transition hover:text-[#76243E]"
                    >
                      {copiedSessionId === item.session.id
                        ? "Lien copié"
                        : "Copier le lien"}
                    </button>
                  </div>
                  <button
                    type="button"
                    disabled={accessBlocked}
                    onClick={() => openLiveItem(item)}
                    className={`rounded-full px-4 py-2.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                      item.isCreator ||
                      item.session.accessType === "public" ||
                      item.isEnrolled
                        ? "bg-[#76243E] text-white hover:bg-[#8b2c4b]"
                        : "border border-[#76243E] text-[#76243E] hover:bg-[#FCE8EF]"
                    }`}
                  >
                    {item.isCreator
                      ? isLiveNow
                        ? "Rejoindre"
                        : "Ouvrir la salle"
                      : accessBlocked
                        ? "Réservé aux inscrits"
                        : item.session.accessType === "private"
                          ? "Demander l’autorisation"
                          : item.isEnrolled
                        ? "Entrer directement"
                        : "Rejoindre le live"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default LivesHub;
