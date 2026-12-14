import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get, post } from "../../api";
import type { Course } from "../../courses/courses.interfaces";
import LiveDevicePreview from "../components/liveDevicePreview";
import LiveScheduleForm from "../components/liveScheduleForm";
import { getCurrentUser } from "../liveService";
import type {
  LiveAccessType,
  LiveCredentials,
  LiveSession,
} from "../lives.interfaces";

function LiveSchedule() {
  const { courseId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const initialMode =
    searchParams.get("mode") === "schedule" ? "schedule" : "instant";

  const [mode, setMode] = useState<"instant" | "schedule">(initialMode);
  const [course, setCourse] = useState<Course | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [accessType, setAccessType] = useState<LiveAccessType>("private");
  const [scheduledAt, setScheduledAt] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [microphoneEnabled, setMicrophoneEnabled] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { error, handleError, clearError } = useApiError();

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    get<Course>(`courses/${courseId}`)
      .then((response) => {
        if (active) {
          setCourse(response.data);
          setTitle(`${response.data.title} — cours en direct`);
        }
      })
      .catch(handleError);

    return () => {
      active = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, [courseId, handleError]);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraEnabled]);

  async function toggleDevice(kind: "audio" | "video") {
    clearError();
    try {
      let stream = streamRef.current;
      let track = stream?.getTracks().find((item) => item.kind === kind);
      if (!track) {
        const deviceStream = await navigator.mediaDevices.getUserMedia(
          kind === "video"
            ? { video: true, audio: false }
            : { video: false, audio: true },
        );
        stream = new MediaStream([
          ...(stream?.getTracks() ?? []),
          ...deviceStream.getTracks(),
        ]);
        streamRef.current = stream;
        track = stream.getTracks().find((item) => item.kind === kind);
        if (track) track.enabled = false;
      }
      if (!track) throw new Error("Périphérique introuvable.");
      track.enabled = !track.enabled;
      if (kind === "video") setCameraEnabled(track.enabled);
      else setMicrophoneEnabled(track.enabled);
      if (videoRef.current) videoRef.current.srcObject = streamRef.current;
    } catch (mediaError) {
      handleError(mediaError);
    }
  }

  async function handleCreateSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!courseId || !course) return;
    clearError();
    setSubmitting(true);

    try {
      const targetDate =
        mode === "instant"
          ? new Date().toISOString()
          : new Date(scheduledAt).toISOString();

      const sessionResponse = await post<LiveSession>(
        {
          courseId,
          title: title.trim(),
          description: description.trim(),
          accessType,
          scheduledAt: targetDate,
        },
        "lives",
      );
      const createdSession = sessionResponse.data;

      // On coupe l'aperçu local avant d'entrer dans la salle LiveKit
      streamRef.current?.getTracks().forEach((track) => track.stop());

      if (mode === "instant") {
        // Comme Google Meet : création + démarrage immédiat + ouverture de la salle
        const credentialsResponse = await post<LiveCredentials>(
          {},
          `lives/${createdSession.id}/start`,
        );
        navigate(`/course/${courseId}/live/${createdSession.id}`, {
          state: {
            session: { ...createdSession, status: "live" },
            credentials: credentialsResponse.data,
            initialCamera: cameraEnabled,
            initialMic: microphoneEnabled,
            justCreated: true,
          },
        });
        return;
      }

      navigate(`/course/${courseId}/live/${createdSession.id}`, {
        state: {
          session: createdSession,
          initialCamera: cameraEnabled,
          initialMic: microphoneEnabled,
        },
      });
    } catch (scheduleError) {
      handleError(scheduleError);
    } finally {
      setSubmitting(false);
    }
  }

  if (user?.role !== "teacher") {
    return (
      <main className="themed-workspace min-h-screen p-6">
        <section className="workspace-card mx-auto max-w-3xl rounded-3xl border p-8 text-center shadow-sm">
          <p className="font-bold text-[#76243E]">
            La création des lives est réservée aux professeurs.
          </p>
          <Link
            to={courseId ? `/course/${courseId}` : "/lives"}
            className="mt-4 inline-flex rounded-full bg-[#171518] px-5 py-3 text-sm font-bold text-white no-underline"
          >
            Retour
          </Link>
        </section>
      </main>
    );
  }

  if (!course && !error) {
    return (
      <main className="themed-workspace min-h-screen p-8">
        <p className="text-sm text-[#827c80]">Préparation de votre salle...</p>
      </main>
    );
  }

  const canSubmit = Boolean(
    course &&
      title.trim().length >= 2 &&
      description.trim().length >= 3 &&
      (mode === "instant" || scheduledAt),
  );

  return (
    <main className="themed-workspace min-h-[calc(100vh-7rem)] py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to={courseId ? `/course/${courseId}` : "/lives"}
            className="text-xs font-bold text-[#76243E] no-underline hover:underline"
          >
            ← Retour au cours
          </Link>
          <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[1.8px] text-[#9b8b91]">
            Pré-salle Google Meet
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-[#171518]">
            {course?.title ?? "Nouveau live"}
          </h1>
        </div>
        <span className="workspace-card rounded-full border px-4 py-2 text-xs font-semibold text-[#76243E]">
          Vérification audio & vidéo
        </span>
      </div>

      <ErrorMessage message={error} />

      <div className="mt-4 grid items-center gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(340px,.65fr)]">
        <LiveDevicePreview
          videoRef={videoRef}
          teacherName={course?.teacher?.name ?? user?.name ?? "Professeur"}
          cameraEnabled={cameraEnabled}
          microphoneEnabled={microphoneEnabled}
          onToggleCamera={() => void toggleDevice("video")}
          onToggleMicrophone={() => void toggleDevice("audio")}
        />
        <LiveScheduleForm
          mode={mode}
          title={title}
          description={description}
          accessType={accessType}
          scheduledAt={scheduledAt}
          submitting={submitting}
          canSubmit={canSubmit}
          onModeChange={setMode}
          onTitleChange={setTitle}
          onDescriptionChange={setDescription}
          onAccessTypeChange={setAccessType}
          onScheduledAtChange={setScheduledAt}
          onSubmit={(event) => void handleCreateSubmit(event)}
        />
      </div>
    </main>
  );
}

export default LiveSchedule;
