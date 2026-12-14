import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get } from "../../api";
import type { Course } from "../../courses/courses.interfaces";
import CourseLiveSessionCard from "./courseLiveSessionCard";
import type { LiveSession } from "../lives.interfaces";

interface TeacherAccount {
  id: string;
  name: string;
  email: string;
  role: "admin" | "teacher" | "learner";
}

interface CourseLivesProps {
  course: Course;
  isEnrolled: boolean;
}

function readUser(): TeacherAccount | null {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (
      user &&
      typeof user.id === "string" &&
      typeof user.name === "string" &&
      typeof user.email === "string"
    ) {
      return user as TeacherAccount;
    }
    return null;
  } catch {
    return null;
  }
}

function CourseLives({ course, isEnrolled }: CourseLivesProps) {
  const [sessions, setSessions] = useState<LiveSession[]>([]);
  const [loading, setLoading] = useState(true);
  const { error, handleError, clearError } = useApiError();
  const user = readUser();
  const isTeacher = user?.role === "teacher";
  const navigate = useNavigate();

  const loadSessions = useCallback(async () => {
    try {
      const response = await get<LiveSession[]>(`courses/${course.id}/lives`);
      setSessions(response.data);
    } catch (loadError) {
      handleError(loadError);
    } finally {
      setLoading(false);
    }
  }, [course.id, handleError]);

  useEffect(() => {
    void loadSessions();
  }, [loadSessions]);

  function openLive(session: LiveSession) {
    clearError();
    navigate(`/course/${course.id}/live/${session.id}`, {
      state: { session },
    });
  }

  function joinLive(session: LiveSession) {
    clearError();
    if (session.accessType === "enrolled") {
      if (!isEnrolled) {
        handleError(
          new Error("Ce live est réservé aux apprenants inscrits à ce cours."),
        );
        return;
      }
      openLive(session);
      return;
    }
    if (session.accessType === "private" || !isEnrolled) {
      navigate(`/live/join/${encodeURIComponent(session.slug)}`);
      return;
    }
    openLive(session);
  }

  return (
    <section className="mt-9">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#9b8b91]">
          Apprendre ensemble
        </p>
        <h2 className="mt-1 text-2xl font-black">Cours en direct</h2>
        <p className="mt-1 text-sm text-[#827c80]">
          Rejoignez une session ou retrouvez les directs programmés pour ce cours.
        </p>
      </div>

      <ErrorMessage message={error} />
      {loading ? (
        <p className="text-sm text-[#827c80]">Chargement des lives...</p>
      ) : sessions.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#e9dfe3] p-5 text-sm text-[#827c80]">
          Aucun live n’est encore programmé pour ce cours.
        </p>
      ) : (
        <div className="space-y-3">
          {sessions.map((session) => (
            <CourseLiveSessionCard
              key={session.id}
              session={session}
              isTeacher={isTeacher}
              isEnrolled={isEnrolled}
              onOpen={() => openLive(session)}
              onJoin={() => joinLive(session)}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default CourseLives;
