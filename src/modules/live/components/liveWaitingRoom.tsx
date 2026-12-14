import { Link } from "react-router-dom";
import LiveShareLinks from "./liveShareLinks";
import type { LiveSession } from "../lives.interfaces";

interface LiveWaitingRoomProps {
  courseId?: string | null;
  session: LiveSession;
  isTeacher: boolean;
  starting: boolean;
  onStart: () => void;
  learnerMessage?: string;
}

function formatLiveDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(value));
}

function LiveWaitingRoom({
  courseId,
  session,
  isTeacher,
  starting,
  onStart,
  learnerMessage,
}: LiveWaitingRoomProps) {
  return (
    <div className="flex min-h-full flex-col p-5 md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            to={courseId ? `/course/${courseId}` : "/courses"}
            className="live-wait-link text-xs font-bold no-underline hover:underline"
          >
            ← Retour au cours
          </Link>
          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#76243E]">
            Salle de cours en direct
          </p>
          <h1 className="mt-1 text-2xl font-black">{session.title}</h1>
          <p className="live-room-muted mt-1 text-xs">
            {formatLiveDate(session.scheduledAt)}
          </p>
        </div>
        <span className="live-wait-status rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase">
          {session.status === "live" ? "En direct" : "Séance programmée"}
        </span>
      </header>

      <section className="live-wait-card my-auto grid min-h-[min(68vh,680px)] overflow-hidden rounded-[28px] border shadow-2xl xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="live-wait-stage flex flex-col items-center justify-center p-8 text-center">
          <div className="live-wait-avatar grid size-24 place-items-center rounded-full border text-3xl font-bold">
            {isTeacher ? "P" : "●"}
          </div>
          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#76243E]">
            {isTeacher ? "Votre salle est prête" : "En attente du professeur"}
          </p>
          <h2 className="mt-2 max-w-xl text-2xl font-black">
            {isTeacher
              ? "Vous êtes prêt à rejoindre vos apprenants ?"
              : "Le live n’a pas encore commencé."}
          </h2>
          <p className="live-room-muted mt-3 max-w-lg text-sm leading-6">
            {learnerMessage ??
              (isTeacher
                ? "La salle s’ouvrira en plein écran. Vous pourrez régler votre caméra, votre micro et partager votre écran."
                : "Gardez cette page ouverte. Vous pourrez rejoindre la salle dès que le professeur aura démarré le live.")}
          </p>
          {isTeacher ? (
            <button
              type="button"
              disabled={starting || session.status === "ended"}
              onClick={onStart}
              className="mt-7 min-h-12 rounded-full bg-[#76243E] px-7 text-sm font-extrabold text-white transition hover:bg-[#8b2c4b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {starting
                ? "Connexion..."
                : session.status === "live"
                  ? "Rejoindre le live"
                  : "Démarrer le live"}
            </button>
          ) : (
            <Link
              to={courseId ? `/course/${courseId}` : "/courses"}
              className="live-wait-back mt-7 inline-flex min-h-12 items-center rounded-full border px-6 text-sm font-bold no-underline transition"
            >
              {courseId ? "Retourner au cours" : "Retourner à mes cours"}
            </Link>
          )}
        </div>

        <aside className="live-wait-aside flex flex-col justify-center border-t p-6 xl:border-l xl:border-t-0">
          <p className="text-[10px] font-extrabold uppercase tracking-[1.6px] text-[#76243E]">
            Votre séance
          </p>
          <h3 className="mt-2 text-lg font-bold">{session.title}</h3>
          <p className="live-room-muted mt-2 text-xs leading-5">
            {session.description}
          </p>
          <dl className="live-room-muted mt-6 space-y-4 text-xs">
            <div>
              <dt className="live-wait-label">Date et heure</dt>
              <dd className="mt-1 font-semibold">
                {formatLiveDate(session.scheduledAt)}
              </dd>
            </div>
            <div>
              <dt className="live-wait-label">Accès</dt>
              <dd className="mt-1 font-semibold">
                {session.accessType === "private"
                  ? "Privé · validation du professeur"
                  : session.accessType === "public"
                    ? "Public · accès direct"
                    : "Réservé aux apprenants inscrits"}
              </dd>
            </div>
          </dl>
          {isTeacher && (
            <LiveShareLinks session={session} />
          )}
        </aside>
      </section>
    </div>
  );
}

export default LiveWaitingRoom;
