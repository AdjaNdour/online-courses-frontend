import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { post } from "../../api";
import LiveWaitingRoom from "../components/liveWaitingRoom";
import type { LiveCredentials, LiveParticipant, LiveSession } from "../lives.interfaces";

const LiveRoom = lazy(() => import("../components/liveRoom"));

interface JoinResponse {
  participant: LiveParticipant;
  ticket: string;
  session: LiveSession;
}

interface ParticipantStatusResponse {
  participant: LiveParticipant;
  session: LiveSession;
  credentials: LiveCredentials | null;
}

function LiveInvitePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState<LiveSession | null>(null);
  const [ticket, setTicket] = useState("");
  const [credentials, setCredentials] = useState<LiveCredentials | null>(null);
  const [participantStatus, setParticipantStatus] =
    useState<LiveParticipant["status"]>("waiting");
  const [ended, setEnded] = useState(false);
  const [loading, setLoading] = useState(true);
  const { error, handleError, clearError } = useApiError();

  useEffect(() => {
    let active = true;
    async function requestAccess() {
      if (!slug) {
        handleError(new Error("Le lien d’invitation est invalide."));
        setLoading(false);
        return;
      }
      try {
        const response = await post<JoinResponse>(
          {},
          `lives/public/${encodeURIComponent(slug)}/join`,
        );
        if (active) {
          setSession(response.data.session);
          setParticipantStatus(response.data.participant.status);
          setTicket(response.data.ticket);
          clearError();
        }
      } catch (joinError) {
        if (active) handleError(joinError);
      } finally {
        if (active) setLoading(false);
      }
    }

    void requestAccess();
    return () => {
      active = false;
    };
  }, [clearError, handleError, slug]);

  useEffect(() => {
    if (!ticket || credentials || ended) return;
    let active = true;
    let timeoutId = 0;

    async function pollStatus() {
      try {
        const response = await post<ParticipantStatusResponse>(
          { ticket },
          "lives/participant/status",
        );
        if (!active) return;
        setSession(response.data.session);
        setParticipantStatus(response.data.participant.status);
        clearError();
        if (response.data.session.status === "ended") {
          setEnded(true);
          return;
        }
        if (response.data.credentials) {
          setCredentials(response.data.credentials);
          clearError();
          return;
        }
      } catch (statusError) {
        if (active) handleError(statusError);
      }
      if (active) timeoutId = window.setTimeout(() => void pollStatus(), 3000);
    }

    void pollStatus();
    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, [clearError, credentials, ended, handleError, ticket]);

  const learnerMessage = ended
    ? "Cette séance est terminée."
    : participantStatus === "waiting"
      ? "Votre demande d’accès a été envoyée. Gardez cette page ouverte; vous entrerez dès que le professeur vous aura accepté."
      : session?.status === "live"
        ? "Votre accès est accepté. Connexion à la salle en cours..."
        : "Votre accès est accepté. Vous entrerez automatiquement dès que le professeur démarrera le live.";

  return (
    <main className="themed-workspace min-h-[calc(100vh-7rem)] p-4 md:p-6">
      {loading ? (
        <div className="live-call-screen grid min-h-[65vh] place-items-center rounded-[24px] text-sm">
          Préparation de votre demande d’accès...
        </div>
      ) : credentials && session ? (
        <Suspense
          fallback={
            <div className="live-call-screen grid h-[min(1000px,calc(100vh-130px))] min-h-[540px] place-items-center rounded-[24px] text-sm">
              Préparation de la salle vidéo...
            </div>
          }
        >
          <div className="live-call-screen h-[min(1000px,calc(100vh-130px))] min-h-[540px] overflow-hidden rounded-[24px] shadow-xl">
            <LiveRoom
              token={credentials.token}
              url={credentials.url}
              title={session.title}
              isTeacher={false}
              session={session}
              onLeave={() =>
                navigate(
                  session.courseId ? `/course/${session.courseId}` : "/courses",
                )
              }
              requestPresentation={async () => {
                await post({ ticket }, "lives/participant/presentation-requests");
              }}
            />
          </div>
        </Suspense>
      ) : session ? (
        <div className="live-call-screen min-h-[65vh] overflow-hidden rounded-[24px] shadow-xl">
          <LiveWaitingRoom
            courseId={session.courseId}
            session={session}
            isTeacher={false}
            starting={false}
            onStart={() => undefined}
            learnerMessage={learnerMessage}
          />
        </div>
      ) : (
        <section className="workspace-card mx-auto mt-12 max-w-xl rounded-3xl border p-8 text-center shadow-xl">
          <ErrorMessage message={error || "Impossible d’ouvrir ce lien live."} />
          <button
            type="button"
            onClick={() => navigate("/courses")}
            className="mt-4 rounded-full bg-[#76243E] px-5 py-3 text-sm font-bold text-white"
          >
            Retourner à mes cours
          </button>
        </section>
      )}
      {error && session && (
        <ErrorMessage message={error} />
      )}
    </main>
  );
}

export default LiveInvitePage;
