import { useCallback, useEffect, useRef, useState } from "react";
import { Room, RoomEvent, Track } from "livekit-client";
import ErrorMessage from "../../../components/errorMessage";
import AppIcon from "../../../components/appIcon";
import { useApiError } from "../../../hooks/useApiError";
import LiveParticipantsPanel from "./liveParticipantsPanel";
import LiveRoomControls from "./liveRoomControls";
import type {
  LiveChatMessage,
  LiveReactionBubble,
  LiveSession,
} from "../lives.interfaces";

interface LiveRoomProps {
  token: string;
  url: string;
  title: string;
  session: LiveSession;
  isTeacher: boolean;
  onLeave: () => void;
  requestPresentation?: () => Promise<void>;
}

import { liveReactions } from "../liveReactions";

const REACTION_TOPIC = "course-live-reaction";
const CHAT_TOPIC = "course-live-chat";

function LiveRoom({
  token,
  url,
  title,
  session,
  isTeacher,
  onLeave,
  requestPresentation,
}: LiveRoomProps) {
  const roomShellRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<Room | null>(null);
  const reactionTimers = useRef(new Map<string, number>());
  const [microphoneEnabled, setMicrophoneEnabled] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [screenShareEnabled, setScreenShareEnabled] = useState(false);
  const [presentationRequested, setPresentationRequested] = useState(false);
  const [connecting, setConnecting] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [participants, setParticipants] = useState<string[]>(["Vous"]);
  const [messages, setMessages] = useState<LiveChatMessage[]>([]);
  const [reactions, setReactions] = useState<LiveReactionBubble[]>([]);
  const { error, handleError, clearError } = useApiError();

  const addReaction = useCallback((emoji: string, name: string) => {
    const id = `${Date.now()}-${Math.random()}`;
    setReactions((current) => [
      ...current,
      {
        id,
        emoji,
        senderName: name,
        offsetLeft: 20 + Math.random() * 60,
      },
    ]);

    const timerId = window.setTimeout(() => {
      setReactions((current) =>
        current.filter((reaction) => reaction.id !== id),
      );
      reactionTimers.current.delete(id);
    }, 2400);
    reactionTimers.current.set(id, timerId);
  }, []);

  useEffect(() => {
    function syncFullscreenState() {
      setIsFullscreen(document.fullscreenElement === roomShellRef.current);
    }

    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  useEffect(() => {
    let active = true;
    const room = new Room({ adaptiveStream: true, dynacast: true });
    const stage = stageRef.current;
    if (!stage) return;

    const tiles = new Map<string, HTMLDivElement>();
    const tileKey = (identity: string, source: Track.Source) =>
      `${identity}:${source}`;
    const getTile = (
      identity: string,
      name: string,
      source = Track.Source.Camera,
    ) => {
      const key = tileKey(identity, source);
      const current = tiles.get(key);
      if (current) return current;

      const isScreenShare = source === Track.Source.ScreenShare;
      const tile = document.createElement("div");
      tile.className = isScreenShare
        ? "absolute inset-0 z-10 overflow-hidden rounded-2xl bg-black ring-1 ring-white/10"
        : "relative min-h-0 overflow-hidden rounded-2xl bg-[#272128] ring-1 ring-white/10";
      tile.dataset.screenShare = String(isScreenShare);

      const avatar = document.createElement("span");
      avatar.dataset.avatar = "true";
      avatar.className =
        "absolute left-1/2 top-1/2 z-0 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#76243E] text-2xl font-bold text-white shadow-xl";
      avatar.textContent = (name || identity).slice(0, 1).toUpperCase();
      const label = document.createElement("span");
      label.className =
        "absolute bottom-3 left-3 z-10 rounded-full border border-white/10 bg-black/55 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur";
      label.textContent = isScreenShare
        ? `${name || identity} · partage d’écran`
        : name || identity;
      tile.append(avatar, label);
      stage.append(tile);
      tiles.set(key, tile);
      return tile;
    };
    const attachTrack = (track: Track, identity: string, name: string) => {
      const element = track.attach();
      if (track.kind === Track.Kind.Video) {
        const source = track.source ?? Track.Source.Camera;
        const isScreenShare = source === Track.Source.ScreenShare;
        const isLocalCamera =
          !isScreenShare && identity === room.localParticipant.identity;
        element.className = isScreenShare
          ? "relative z-0 h-full w-full bg-black object-contain"
          : `relative z-0 h-full min-h-[45vh] w-full object-cover ${
              isLocalCamera ? "-scale-x-100" : ""
            }`;
        const tile = getTile(identity, name, source);
        tile.querySelector("[data-avatar]")?.remove();
        tile.prepend(element);
      } else {
        element.className = "sr-only";
        stage.append(element);
      }
    };
    const removeTrackTile = (identity: string, source: Track.Source) => {
      const key = tileKey(identity, source);
      const tile = tiles.get(key);
      if (!tile) return;
      if (source === Track.Source.ScreenShare) {
        tile.remove();
        tiles.delete(key);
        return;
      }
      tile.querySelectorAll("video").forEach((video) => video.remove());
      if (!tile.querySelector("[data-avatar]")) {
        const avatar = document.createElement("span");
        avatar.dataset.avatar = "true";
        avatar.className =
          "absolute left-1/2 top-1/2 z-0 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#76243E] text-2xl font-bold text-white shadow-xl";
        avatar.textContent = "●";
        tile.prepend(avatar);
      }
    };
    const removeParticipantTiles = (identity: string) => {
      for (const [key, tile] of tiles) {
        if (key.startsWith(`${identity}:`)) {
          tile.remove();
          tiles.delete(key);
        }
      }
    };
    const updateParticipants = () => {
      setParticipants([
        "Vous",
        ...Array.from(room.remoteParticipants.values()).map(
          (participant) => participant.name || participant.identity,
        ),
      ]);
    };
    room
      .on(RoomEvent.ParticipantConnected, (participant) => {
        getTile(participant.identity, participant.name);
        updateParticipants();
      })
      .on(RoomEvent.ParticipantDisconnected, (participant) => {
        removeParticipantTiles(participant.identity);
        updateParticipants();
      })
      .on(RoomEvent.TrackSubscribed, (track, _publication, participant) => {
        attachTrack(track, participant.identity, participant.name);
      })
      .on(
        RoomEvent.TrackUnsubscribed,
        (track, _publication, participant) => {
          track.detach().forEach((element) => element.remove());
          if (track.kind === Track.Kind.Video) {
            removeTrackTile(
              participant.identity,
              track.source ?? Track.Source.Camera,
            );
          }
        },
      )
      .on(RoomEvent.LocalTrackPublished, (publication) => {
        if (publication.source === Track.Source.ScreenShare) {
          setScreenShareEnabled(true);
        }
        if (publication.track) {
          attachTrack(
            publication.track,
            room.localParticipant.identity,
            room.localParticipant.name || "Vous",
          );
        }
      })
      .on(RoomEvent.LocalTrackUnpublished, (publication) => {
        if (publication.source === Track.Source.ScreenShare) {
          setScreenShareEnabled(false);
        }
        publication.track?.detach().forEach((element) => element.remove());
        removeTrackTile(
          room.localParticipant.identity,
          publication.source ?? Track.Source.Camera,
        );
      })
      .on(RoomEvent.DataReceived, (payload, participant, _kind, topic) => {
        try {
          const data = JSON.parse(new TextDecoder().decode(payload)) as {
            id?: unknown;
            emoji?: unknown;
            text?: unknown;
            sentAt?: unknown;
          };

          if (topic === REACTION_TOPIC) {
            if (
              typeof data.emoji === "string" &&
              liveReactions.some((reaction) => reaction.value === data.emoji)
            ) {
              addReaction(data.emoji, participant?.name || "Participant");
            }
            return;
          }
          if (topic !== CHAT_TOPIC) return;

          const text = typeof data.text === "string" ? data.text.trim() : "";
          if (!text || text.length > 1000) return;
          const senderIdentity = participant?.identity || "unknown";
          setMessages((current) => [
            ...current,
            {
              id:
                typeof data.id === "string"
                  ? `${senderIdentity}:${data.id}`
                  : `${senderIdentity}:${Date.now()}-${Math.random()}`,
              senderName: participant?.name || "Participant",
              senderIdentity,
              isTeacher: senderIdentity === session.teacherId,
              text,
              sentAt:
                typeof data.sentAt === "string" &&
                Number.isFinite(Date.parse(data.sentAt))
                  ? data.sentAt
                  : new Date().toISOString(),
            },
          ].filter(
            (message, index, list) =>
              list.findIndex((item) => item.id === message.id) === index,
          ).slice(-100));
        } catch {
          handleError(new Error("Un message du live n’a pas pu être lu."));
        }
      });

    async function connect() {
      try {
        clearError();
        await room.connect(url, token);
        if (!active) {
          await room.disconnect();
          return;
        }
        roomRef.current = room;
        getTile(
          room.localParticipant.identity,
          room.localParticipant.name || "Vous",
        );
        for (const participant of room.remoteParticipants.values()) {
          getTile(participant.identity, participant.name);
          for (const publication of participant.trackPublications.values()) {
            if (publication.track) {
              attachTrack(
                publication.track,
                participant.identity,
                participant.name,
              );
            }
          }
        }
        updateParticipants();
        setConnecting(false);

        const media = await Promise.allSettled([
          room.localParticipant.setMicrophoneEnabled(true),
          room.localParticipant.setCameraEnabled(true),
        ]);
        if (active) {
          setMicrophoneEnabled(media[0].status === "fulfilled");
          setCameraEnabled(media[1].status === "fulfilled");
          for (const result of media) {
            if (result.status === "rejected") handleError(result.reason);
          }
        }
      } catch (connectError) {
        if (active) {
          handleError(connectError);
          setConnecting(false);
        }
        await room.disconnect();
      }
    }

    void connect();
    return () => {
      active = false;
      for (const timerId of reactionTimers.current.values()) {
        window.clearTimeout(timerId);
      }
      reactionTimers.current.clear();
      roomRef.current = null;
      void room.disconnect();
      stage.replaceChildren();
    };
  }, [addReaction, clearError, handleError, session.teacherId, token, url]);

  async function toggleMicrophone() {
    const room = roomRef.current;
    if (!room) return;
    try {
      const enabled = !microphoneEnabled;
      await room.localParticipant.setMicrophoneEnabled(enabled);
      setMicrophoneEnabled(enabled);
    } catch (toggleError) {
      handleError(toggleError);
    }
  }

  async function toggleCamera() {
    const room = roomRef.current;
    if (!room) return;
    try {
      const enabled = !cameraEnabled;
      await room.localParticipant.setCameraEnabled(enabled);
      setCameraEnabled(enabled);
    } catch (toggleError) {
      handleError(toggleError);
    }
  }

  async function toggleScreenShare() {
    const room = roomRef.current;
    if (!room) return;
    try {
      if (requestPresentation) {
        await requestPresentation();
        setPresentationRequested(true);
        return;
      }
      const enabled = !screenShareEnabled;
      await room.localParticipant.setScreenShareEnabled(enabled);
      setScreenShareEnabled(enabled);
    } catch (shareError) {
      handleError(shareError);
    }
  }

  async function sendReaction(emoji: string) {
    const room = roomRef.current;
    if (!room) return;
    try {
      await room.localParticipant.publishData(
        new TextEncoder().encode(JSON.stringify({ emoji })),
        { reliable: true, topic: REACTION_TOPIC },
      );
      addReaction(emoji, room.localParticipant.name || "Vous");
    } catch (reactionError) {
      handleError(reactionError);
    }
  }

  async function sendMessage(text: string): Promise<boolean> {
    const room = roomRef.current;
    const cleanText = text.trim();
    if (!room || !cleanText || cleanText.length > 1000) return false;

    const sentAt = new Date().toISOString();
    const id = `${Date.now()}-${Math.random()}`;
    const senderIdentity = room.localParticipant.identity;
    try {
      await room.localParticipant.publishData(
        new TextEncoder().encode(JSON.stringify({ id, text: cleanText, sentAt })),
        { reliable: true, topic: CHAT_TOPIC },
      );
      setMessages((current) =>
        [
          ...current,
          {
            id: `${senderIdentity}:${id}`,
            senderName: room.localParticipant.name || "Vous",
            senderIdentity,
            isTeacher,
            text: cleanText,
            sentAt,
          },
        ].slice(-100),
      );
      return true;
    } catch (messageError) {
      handleError(messageError);
      return false;
    }
  }

  async function toggleFullscreen() {
    const roomShell = roomShellRef.current;
    if (!roomShell) return;
    try {
      if (document.fullscreenElement === roomShell) {
        await document.exitFullscreen();
      } else {
        await roomShell.requestFullscreen();
      }
    } catch (fullscreenError) {
      handleError(fullscreenError);
    }
  }

  async function leaveRoom() {
    onLeave();
  }

  return (
    <section
      ref={roomShellRef}
      className="live-room-shell flex h-full min-h-0 flex-col"
    >
      <header className="live-room-header flex shrink-0 items-center justify-between gap-4 border-b px-4 py-3 md:px-6">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[1.7px] text-[#e4a5b7]">
            <span className="size-2 rounded-full bg-[#f04761] shadow-[0_0_12px_rgba(240,71,97,.75)]" />
            En direct
          </p>
          <h1 className="truncate text-sm font-bold md:text-base">{title}</h1>
          {session.description && (
            <p className="live-room-muted mt-0.5 line-clamp-1 text-[10px]">
              {session.description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <div className="live-room-status-pill rounded-full border px-3 py-2 text-[10px] font-semibold">
            {connecting
              ? "Connexion..."
              : `${participants.length} participant${participants.length > 1 ? "s" : ""}`}
          </div>
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={
              isFullscreen ? "Quitter le plein écran" : "Passer en plein écran"
            }
            aria-pressed={isFullscreen}
            className="live-room-fullscreen-button inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-[10px] font-bold transition"
          >
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              {isFullscreen ? (
                <path
                  d="M8 3v5H3m13-5v5h5M8 21v-5H3m13 5v-5h5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
            <span className="max-sm:hidden">
              {isFullscreen ? "Quitter plein écran" : "Plein écran"}
            </span>
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 max-md:flex-col">
        <div className="relative flex min-w-0 flex-1 p-3 md:p-5">
          <div
            ref={stageRef}
            className={`relative grid min-h-0 flex-1 auto-rows-fr gap-3 ${
              participants.length < 2
                ? "grid-cols-1"
                : "grid-cols-1 sm:grid-cols-2"
            }`}
            aria-label="Flux vidéo du live"
          />
          {connecting && (
            <div className="absolute inset-3 grid place-items-center rounded-2xl bg-[#0f0d10]/80 text-xs font-semibold text-white/75 md:inset-5">
              Préparation de la connexion vidéo…
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-live="polite">
            {reactions.map((reaction) => {
              const reactionDefinition = liveReactions.find(
                (item) => item.value === reaction.emoji,
              );
              if (!reactionDefinition) return null;

              return (
                <span
                  key={reaction.id}
                  className="live-reaction-bubble absolute bottom-28 grid -translate-x-1/2 place-items-center rounded-full border border-white/10 bg-[#211e23]/95 p-3 text-white shadow-xl"
                  style={{ left: `${reaction.offsetLeft}%` }}
                  role="img"
                  aria-label={`${reaction.senderName} a réagi : ${reactionDefinition.label}`}
                >
                  <AppIcon
                    name={reactionDefinition.icon}
                    className="size-5"
                  />
                </span>
              );
            })}
          </div>
          {error && (
            <div className="absolute left-1/2 top-6 z-20 w-[min(90%,560px)] -translate-x-1/2">
              <ErrorMessage message={error} />
            </div>
          )}
        </div>
        <LiveParticipantsPanel
          participants={participants}
          session={session}
          isTeacher={isTeacher}
          connecting={connecting}
          messages={messages}
          onSendMessage={sendMessage}
        />
      </div>

      <LiveRoomControls
        microphoneEnabled={microphoneEnabled}
        cameraEnabled={cameraEnabled}
        screenShareEnabled={screenShareEnabled}
        presentationRequested={presentationRequested}
        connecting={connecting}
        onToggleMicrophone={() => void toggleMicrophone()}
        onToggleCamera={() => void toggleCamera()}
        onToggleScreenShare={() => void toggleScreenShare()}
        onSendReaction={(emoji) => void sendReaction(emoji)}
        onLeave={() => void leaveRoom()}
      />
    </section>
  );
}

export default LiveRoom;
