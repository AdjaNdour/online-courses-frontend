import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get, post } from "../../api";
import LiveWaitingRoom from "../components/liveWaitingRoom";
import type { LiveCredentials, LiveSession } from "../lives.interfaces";

const LiveRoom = lazy(() => import("../components/liveRoom"));

interface LiveRouteState {
  session?: LiveSession;
  credentials?: LiveCredentials;
  ticket?: string;
}

function getUserRole() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null")?.role as
      | "teacher"
      | "learner"
      | "admin"
      | undefined;
  } catch {
    return undefined;
  }
}

function LiveSessionPage() {
  const { courseId, sessionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = (location.state as LiveRouteState | null) ?? {};
  const [session, setSession] = useState<LiveSession | null>(
    routeState.session ?? null,
  );
  const [credentials, setCredentials] = useState<LiveCredentials | null>(
    routeState.credentials ?? null,
  );
  const [loading, setLoading] = useState(!routeState.session);
  const [starting, setStarting] = useState(false);
  const [presentationMessage, setPresentationMessage] = useState("");
  const [directJoinAttempted, setDirectJoinAttempted] = useState(false);
  const { error, handleError, clearError } = useApiError();
  const isTeacher = getUserRole() === "teacher";
  const activeSessionId = session?.id;

  const loadSession = useCallback(async () => {
    if (!courseId || !sessionId) return;
    try {
      const response = await get<LiveSession[]>(`courses/${courseId}/lives`);
      const found = response.data.find((item) => item.id === sessionId) ?? null;
      if (!found) throw new Error("Cette séance en direct est introuvable.");
      setSession(found);
    } catch (loadError) {
      handleError(loadError);
    } finally {
      setLoading(false);
    }
  }, [courseId, handleError, sessionId]);

  useEffect(() => {
    if (!routeState.session) void loadSession();
  }, [loadSession, routeState.session]);

  useEffect(() => {
    if (!isTeacher && session?.accessType === "private" && session.slug) {
      navigate(`/live/join/${encodeURIComponent(session.slug)}`, {
        replace: true,
      });
    }
  }, [isTeacher, navigate, session]);

  useEffect(() => {
    if (!activeSessionId || !courseId || isTeacher || credentials) return;
    let active = true;
    let timeoutId = 0;

    async function joinAsEnrolledLearner() {
      try {
        const response = await post<{
          session: LiveSession;
          credentials: LiveCredentials | null;
        }>({}, `lives/${activeSessionId}/join`);
        if (!active) return;
        setSession(response.data.session);
        if (response.data.credentials) {
          setCredentials(response.data.credentials);
          clearError();
          return;
        }
        setDirectJoinAttempted(true);
      } catch (joinError) {
        if (active) {
          setDirectJoinAttempted(true);
          handleError(joinError);
        }
        return;
      }
      if (active) {
        timeoutId = window.setTimeout(
          () => void joinAsEnrolledLearner(),
          4000,
        );
      }
    }

    void joinAsEnrolledLearner();
    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, [
    activeSessionId,
    clearError,
    courseId,
    credentials,
    handleError,
    isTeacher,
  ]);

  async function startLive() {
    if (!session) return;
    clearError();
    setStarting(true);
    try {
      const response = await post<LiveCredentials>(
        {},
        `lives/${session.id}/start`,
      );
      setCredentials(response.data);
      setSession((current) =>
        current ? { ...current, status: "live" } : current,
      );
    } catch (startError) {
      handleError(startError);
    } finally {
      setStarting(false);
    }
  }

  async function requestPresentation() {
    if (!routeState.ticket) return;
    clearError();
    await post(
      { ticket: routeState.ticket },
      "lives/participant/presentation-requests",
    );
    setPresentationMessage(
      "Votre demande de partage d’écran a été envoyée au professeur.",
    );
  }

  if (loading) {
    return (
      <main className="themed-workspace grid min-h-[65vh] place-items-center rounded-3xl p-8">
        <p className="text-sm text-[#827c80]">Ouverture de la salle...</p>
      </main>
    );
  }

  if (!session || !courseId) {
    return (
      <main className="themed-workspace grid min-h-[65vh] place-items-center rounded-3xl p-6">
        <section className="workspace-card max-w-xl rounded-3xl border p-8 text-center shadow-xl">
          <ErrorMessage
            message={error || "Impossible de trouver cette salle."}
          />
          <button
            type="button"
            onClick={() =>
              navigate(courseId ? `/course/${courseId}` : "/courses")
            }
            className="mt-4 rounded-full bg-[#171518] px-5 py-3 text-sm font-bold text-white"
          >
            Retour au cours
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="themed-workspace min-h-[calc(100vh-7rem)]">
      {error && !credentials && (
        <ErrorMessage message={error} />
      )}

      {credentials ? (
        <Suspense
          fallback={
            <div className="live-call-screen live-room-loading mt-5 grid h-[min(1000px,calc(100vh-130px))] min-h-[540px] place-items-center rounded-[24px] text-sm font-semibold">
              Préparation de la salle vidéo...
            </div>
          }
        >
          <div className="live-call-screen mt-5 h-[min(1000px,calc(100vh-130px))] min-h-[540px] overflow-hidden rounded-[24px] shadow-xl">
            <LiveRoom
              token={credentials.token}
              url={credentials.url}
              title={session.title}
              session={session}
              isTeacher={isTeacher}
              onLeave={() => navigate(`/course/${courseId}`)}
              requestPresentation={
                routeState.ticket ? requestPresentation : undefined
              }
            />
          </div>
        </Suspense>
      ) : (
        <div className="live-call-screen mt-5 min-h-[65vh] overflow-hidden rounded-[24px] shadow-xl">
          <LiveWaitingRoom
            courseId={courseId}
            session={session}
            isTeacher={isTeacher}
            starting={starting}
            onStart={() => void startLive()}
            learnerMessage={
              directJoinAttempted
                ? "Connexion en attente du démarrage du live..."
                : undefined
            }
          />
        </div>
      )}

      {presentationMessage && (
        <p className="workspace-success mt-3 rounded-xl px-4 py-3 text-xs">
          {presentationMessage}
        </p>
      )}
    </main>
  );
}

export default LiveSessionPage;
