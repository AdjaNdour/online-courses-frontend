import { useCallback, useEffect, useState } from "react";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get, post } from "../../api";
import type { LiveParticipant, LiveSession } from "../lives.interfaces";

interface TeacherParticipantListProps {
  session: LiveSession;
}

function TeacherParticipantList({ session }: TeacherParticipantListProps) {
  const [participants, setParticipants] = useState<LiveParticipant[]>([]);
  const [loadingId, setLoadingId] = useState("");
  const { error, handleError, clearError } = useApiError();

  const refresh = useCallback(async () => {
    try {
      const response = await get<LiveParticipant[]>(
        `lives/${session.id}/participants`,
      );
      setParticipants(response.data);
      clearError();
    } catch (loadError) {
      handleError(loadError);
    }
  }, [clearError, handleError, session.id]);

  useEffect(() => {
    void refresh();
    const intervalId = window.setInterval(() => void refresh(), 8000);
    return () => window.clearInterval(intervalId);
  }, [refresh]);

  async function admit(participantId: string) {
    setLoadingId(participantId);
    clearError();
    try {
      await post(
        {},
        `lives/${session.id}/participants/${participantId}/admit`,
      );
      await refresh();
    } catch (admitError) {
      handleError(admitError);
    } finally {
      setLoadingId("");
    }
  }

  return (
    <div className="mt-4 rounded-xl border border-[#eee7e9] bg-[#fbf9fa] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold text-[#76243E]">Salle d’attente</p>
        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-[#827c80]">
          {
            participants.filter(
              (participant) => participant.status === "waiting",
            ).length
          }{" "}
          en attente
        </span>
      </div>
      <ErrorMessage message={error} />
      {participants.length === 0 ? (
        <p className="mt-3 text-xs text-[#91868b]">
          Aucun participant ne s’est encore présenté.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {participants.map((participant) => (
            <li
              key={participant.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white px-3 py-2"
            >
              <span className="text-xs font-semibold">
                {participant.name}
                <span className="ml-2 font-normal text-[#91868b]">
                  {participant.email}
                </span>
              </span>
              {participant.status === "waiting" ? (
                <button
                  type="button"
                  disabled={loadingId === participant.id}
                  onClick={() => void admit(participant.id)}
                  className="rounded-full bg-[#76243E] px-3 py-1.5 text-[10px] font-bold text-white disabled:opacity-50"
                >
                  {loadingId === participant.id ? "Admission..." : "Admettre"}
                </button>
              ) : (
                <span className="text-[10px] font-bold text-emerald-700">
                  Admis
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TeacherParticipantList;
