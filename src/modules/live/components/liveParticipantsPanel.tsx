import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import AppIcon from "../../../components/appIcon";
import { get, post } from "../../api";
import type {
  LiveChatMessage,
  LiveParticipant,
  LiveSession,
} from "../lives.interfaces";
import LiveShareLinks from "./liveShareLinks";

interface LiveParticipantsPanelProps {
  participants: string[];
  session: LiveSession;
  isTeacher: boolean;
  connecting: boolean;
  messages: LiveChatMessage[];
  onSendMessage: (text: string) => Promise<boolean>;
}

type PanelTab = "chat" | "participants";

function LiveParticipantsPanel({
  participants,
  session,
  isTeacher,
  connecting,
  messages,
  onSendMessage,
}: LiveParticipantsPanelProps) {
  const [requests, setRequests] = useState<LiveParticipant[]>([]);
  const [loadingId, setLoadingId] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<PanelTab>("chat");
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const refreshRequests = useCallback(async () => {
    if (!isTeacher) return;
    try {
      const response = await get<LiveParticipant[]>(
        `lives/${session.id}/participants`,
      );
      setRequests(
        response.data.filter((participant) => participant.status === "waiting"),
      );
      setError("");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Impossible de charger les demandes d’accès.",
      );
    }
  }, [isTeacher, session.id]);

  useEffect(() => {
    if (!isTeacher) return;
    void refreshRequests();
    const intervalId = window.setInterval(() => void refreshRequests(), 4000);
    return () => window.clearInterval(intervalId);
  }, [isTeacher, refreshRequests]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function admit(participantId: string) {
    setLoadingId(participantId);
    setError("");
    try {
      await post(
        {},
        `lives/${session.id}/participants/${participantId}/admit`,
      );
      await refreshRequests();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Impossible d’admettre cet apprenant.",
      );
    } finally {
      setLoadingId("");
    }
  }

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = messageText.trim();
    if (!text || sending) return;

    setSending(true);
    try {
      if (await onSendMessage(text)) setMessageText("");
    } finally {
      setSending(false);
    }
  }

  return (
    <aside className="live-room-sidebar flex min-h-0 w-[340px] shrink-0 flex-col overflow-hidden border-l max-lg:w-[300px] max-md:h-[320px] max-md:w-full max-md:border-l-0 max-md:border-t">
      <div className="flex shrink-0 border-b border-[var(--live-room-border)] px-3">
        <button
          type="button"
          onClick={() => setActiveTab("chat")}
          aria-pressed={activeTab === "chat"}
          className={`flex-1 border-b-2 px-3 py-4 text-xs font-bold transition ${
            activeTab === "chat"
              ? "border-[#76243E] text-[#76243E]"
              : "border-transparent live-room-muted hover:text-[#76243E]"
          }`}
        >
          Discussion
          {messages.length > 0 && (
            <span className="ml-2 rounded-full bg-[#FCE8EF] px-2 py-0.5 text-[10px] text-[#76243E]">
              {messages.length}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("participants")}
          aria-pressed={activeTab === "participants"}
          className={`flex-1 border-b-2 px-3 py-4 text-xs font-bold transition ${
            activeTab === "participants"
              ? "border-[#76243E] text-[#76243E]"
              : "border-transparent live-room-muted hover:text-[#76243E]"
          }`}
        >
          Participants
          <span className="ml-2 rounded-full bg-[var(--live-room-canvas)] px-2 py-0.5 text-[10px]">
            {participants.length}
          </span>
        </button>
      </div>

      {activeTab === "chat" ? (
        <>
          <div
            className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4"
            role="log"
            aria-label="Messages du live"
            aria-live="polite"
          >
            {messages.length === 0 ? (
              <div className="m-auto max-w-[220px] text-center">
                <span className="mx-auto grid size-11 place-items-center rounded-full bg-[#FCE8EF] text-lg text-[#76243E]">
                  <AppIcon name="sparkles" className="size-5" />
                </span>
                <p className="mt-3 text-xs font-bold">La discussion commence ici</p>
                <p className="live-room-muted mt-1 text-[11px] leading-5">
                  Envoyez un message : tous les participants du live le verront.
                </p>
              </div>
            ) : (
              messages.map((message) => (
                <article key={message.id} className="flex gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#76243E] text-[10px] font-bold text-white">
                    {message.senderName.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <p className="live-room-participant-name truncate text-[11px] font-bold">
                        {message.senderName}
                      </p>
                      {message.isTeacher && (
                        <span className="rounded-full bg-[#FCE8EF] px-1.5 py-0.5 text-[8px] font-bold text-[#76243E]">
                          Professeur
                        </span>
                      )}
                      <time className="live-room-muted text-[9px]">
                        {new Date(message.sentAt).toLocaleTimeString("fr-FR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </time>
                    </div>
                    <p className="mt-1 break-words rounded-2xl rounded-tl-sm bg-[var(--live-room-canvas)] px-3 py-2 text-xs leading-5">
                      {message.text}
                    </p>
                  </div>
                </article>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
          <form
            onSubmit={(event) => void handleSendMessage(event)}
            className="shrink-0 border-t border-[var(--live-room-border)] p-3"
          >
            <label htmlFor="live-chat-message" className="sr-only">
              Votre message
            </label>
            <div className="flex items-center gap-2 rounded-full bg-[var(--live-room-canvas)] p-1.5 pl-4">
              <input
                id="live-chat-message"
                value={messageText}
                onChange={(event) => setMessageText(event.target.value)}
                disabled={connecting}
                maxLength={1000}
                placeholder="Écrire un message..."
                className="min-w-0 flex-1 bg-transparent py-2 text-xs outline-none placeholder:live-room-muted"
              />
              <button
                type="submit"
                disabled={!messageText.trim() || sending || connecting}
                aria-label="Envoyer le message"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-[#76243E] text-white transition hover:bg-[#8b2c4b] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {sending ? (
                  <span className="text-xs">…</span>
                ) : (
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
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                )}
              </button>
            </div>
            <p className="live-room-muted mt-1.5 px-2 text-[9px]">
              Les messages sont visibles par tous les participants.
            </p>
          </form>
        </>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold">Dans la réunion</h2>
            <span className="live-room-count grid size-8 place-items-center rounded-full text-xs font-extrabold">
              {participants.length}
            </span>
          </div>
          <ul className="mt-3 space-y-1">
            {participants.map((participant, index) => (
              <li
                key={`${participant}-${index}`}
                className="live-room-participant flex items-center gap-3 rounded-xl px-2 py-2 transition"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#76243E] text-xs font-extrabold text-white">
                  {participant.slice(0, 1).toUpperCase()}
                </span>
                <span className="live-room-participant-name min-w-0 flex-1 truncate text-xs font-semibold">
                  {participant}
                  {index === 0 && (
                    <span className="live-room-muted ml-1 font-normal">
                      (vous)
                    </span>
                  )}
                </span>
                {index === 0 && (
                  <span
                    className="size-2 rounded-full bg-emerald-400"
                    aria-label="Vous êtes connecté"
                  />
                )}
              </li>
            ))}
          </ul>

          {isTeacher && (
            <section className="mt-5 border-t border-[var(--live-room-border)] pt-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold">Demandes d’accès</h3>
                <span className="live-room-count grid size-7 place-items-center rounded-full text-[10px] font-extrabold">
                  {requests.length}
                </span>
              </div>
              {error && (
                <p className="mt-2 text-[10px] text-red-600" role="alert">
                  {error}
                </p>
              )}
              {requests.length === 0 ? (
                <p className="live-room-muted mt-3 text-[10px]">
                  Aucune demande en attente.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {requests.map((request) => (
                    <li
                      key={request.id}
                      className="live-room-participant rounded-xl px-2 py-2"
                    >
                      <p className="live-room-participant-name truncate text-[10px] font-semibold">
                        {request.name}
                      </p>
                      <p className="live-room-muted truncate text-[9px]">
                        {request.email}
                      </p>
                      <button
                        type="button"
                        disabled={loadingId === request.id}
                        onClick={() => void admit(request.id)}
                        className="mt-2 w-full rounded-lg bg-[#76243E] px-2 py-1.5 text-[10px] font-bold text-white disabled:opacity-50"
                      >
                        {loadingId === request.id ? "Admission..." : "Admettre"}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <LiveShareLinks session={session} />
            </section>
          )}
        </div>
      )}
    </aside>
  );
}

export default LiveParticipantsPanel;
