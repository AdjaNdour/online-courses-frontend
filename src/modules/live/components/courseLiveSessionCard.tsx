import type { LiveSession } from "../lives.interfaces";
import TeacherParticipantList from "./teacherParticipantList";

interface CourseLiveSessionCardProps {
  session: LiveSession;
  isTeacher: boolean;
  isEnrolled: boolean;
  onOpen: () => void;
  onJoin: () => void;
}

function formatLiveDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(value));
}

function CourseLiveSessionCard({
  session,
  isTeacher,
  isEnrolled,
  onOpen,
  onJoin,
}: CourseLiveSessionCardProps) {
  const ended = session.status === "ended";
  const accessLabel =
    session.accessType === "private"
      ? "Privé · validation du professeur"
      : session.accessType === "public"
        ? "Public · accès direct"
        : "Réservé aux apprenants inscrits";
  const accessBlocked =
    !isTeacher && session.accessType === "enrolled" && !isEnrolled;

  return (
    <article className="rounded-[18px] border border-[#eee7e9] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-extrabold">{session.title}</h3>
            <span
              className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase ${
                session.status === "live"
                  ? "bg-red-50 text-red-700"
                  : ended
                    ? "bg-[#f3eef0] text-[#827c80]"
                    : "bg-[#FCE8EF] text-[#76243E]"
              }`}
            >
              {session.status === "live"
                ? "En direct"
                : ended
                  ? "Terminé"
                  : "Programmé"}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#827c80]">
            {formatLiveDate(session.scheduledAt)}
          </p>
        </div>

        {isTeacher && !ended ? (
          <button
            type="button"
            onClick={onOpen}
            className="rounded-full bg-[#171518] px-4 py-2 text-[10px] font-bold text-white transition hover:bg-black"
          >
            {session.status === "live" ? "Rejoindre le live" : "Ouvrir la salle"}
          </button>
        ) : !isTeacher && !ended ? (
          <button
            type="button"
            disabled={accessBlocked}
            onClick={onJoin}
            className="rounded-full border border-[#76243E] px-4 py-2 text-[10px] font-bold text-[#76243E]"
          >
            {accessBlocked
              ? "Réservé aux inscrits"
              : session.accessType === "private"
                ? "Demander l’autorisation"
                : session.accessType === "public"
                  ? "Rejoindre le live"
                  : "Entrer dans le live"}
          </button>
        ) : null}
      </div>

      <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#655d61]">
        {session.description}
      </p>
      <p className="mt-2 text-[10px] font-semibold text-[#76243E]">
        {accessLabel}
      </p>

      {isTeacher && !ended && <TeacherParticipantList session={session} />}
    </article>
  );
}

export default CourseLiveSessionCard;
