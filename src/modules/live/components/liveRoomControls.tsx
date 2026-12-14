import { useState } from "react";
import AppIcon from "../../../components/appIcon";
import { liveReactions } from "../liveReactions";

interface LiveRoomControlsProps {
  microphoneEnabled: boolean;
  cameraEnabled: boolean;
  screenShareEnabled: boolean;
  presentationRequested: boolean;
  connecting: boolean;
  onToggleMicrophone: () => void;
  onToggleCamera: () => void;
  onToggleScreenShare: () => void;
  onSendReaction: (emoji: string) => void;
  onLeave: () => void;
}

function LiveRoomControls({
  microphoneEnabled,
  cameraEnabled,
  screenShareEnabled,
  presentationRequested,
  connecting,
  onToggleMicrophone,
  onToggleCamera,
  onToggleScreenShare,
  onSendReaction,
  onLeave,
}: LiveRoomControlsProps) {
  const [reactionPickerOpen, setReactionPickerOpen] = useState(false);

  return (
    <footer className="live-room-toolbar relative flex shrink-0 flex-wrap items-center justify-center gap-2 border-t px-3 py-3 md:gap-3 md:px-6">
      {reactionPickerOpen && (
        <div
          className="absolute bottom-full left-1/2 mb-3 flex -translate-x-1/2 gap-2 rounded-full border border-white/10 bg-[#211e23]/95 p-2 shadow-2xl backdrop-blur"
          role="group"
          aria-label="Choisir une réaction"
        >
          {liveReactions.map((reaction) => (
            <button
              key={reaction.value}
              type="button"
              disabled={connecting}
              onClick={() => {
                onSendReaction(reaction.value);
              }}
              aria-label={`Envoyer une réaction : ${reaction.label}`}
              className="grid size-10 place-items-center rounded-full text-xl transition hover:-translate-y-1 hover:bg-white/10 disabled:opacity-50"
            >
              <AppIcon name={reaction.icon} className="size-5" />
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        disabled={connecting}
        onClick={() => setReactionPickerOpen((open) => !open)}
        aria-expanded={reactionPickerOpen}
        aria-label="Afficher les réactions"
        className="grid size-12 place-items-center rounded-full bg-[#302d33] text-xl transition hover:bg-[#403c43] disabled:opacity-50"
      >
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <path d="M9 9h.01M15 9h.01" />
        </svg>
      </button>

      <button
        type="button"
        onClick={onToggleMicrophone}
        disabled={connecting}
        aria-label={microphoneEnabled ? "Couper le micro" : "Activer le micro"}
        className={`flex min-h-12 min-w-[92px] flex-col items-center justify-center gap-1 rounded-full px-4 text-[10px] font-semibold transition disabled:opacity-50 ${
          microphoneEnabled
            ? "bg-[#302d33] text-white hover:bg-[#403c43]"
            : "bg-[#a83949] text-white hover:bg-[#c04455]"
        }`}
      >
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="9" y="2" width="6" height="12" rx="3" />
          <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8" />
          {!microphoneEnabled && <path d="m3 3 18 18" />}
        </svg>
        {microphoneEnabled ? "Micro" : "Micro coupé"}
      </button>
      <button
        type="button"
        onClick={onToggleCamera}
        disabled={connecting}
        aria-label={
          cameraEnabled ? "Désactiver la caméra" : "Activer la caméra"
        }
        className={`flex min-h-12 min-w-[92px] flex-col items-center justify-center gap-1 rounded-full px-4 text-[10px] font-semibold text-white transition disabled:opacity-50 ${
          cameraEnabled
            ? "bg-[#302d33] hover:bg-[#403c43]"
            : "bg-[#a83949] hover:bg-[#c04455]"
        }`}
      >
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="6" width="13" height="12" rx="2" />
          <path d="m16 10 5-3v10l-5-3" />
          {!cameraEnabled && <path d="m3 3 18 18" />}
        </svg>
        {cameraEnabled ? "Caméra" : "Caméra coupée"}
      </button>
      <button
        type="button"
        onClick={onToggleScreenShare}
        disabled={connecting || presentationRequested}
        aria-label={
          presentationRequested
            ? "Demande de présentation envoyée"
            : screenShareEnabled
              ? "Arrêter le partage d’écran"
              : "Partager l’écran"
        }
        className={`flex min-h-12 min-w-[92px] flex-col items-center justify-center gap-1 rounded-full px-4 text-[10px] font-semibold text-white transition disabled:opacity-50 ${
          screenShareEnabled
            ? "bg-[#5c4267] hover:bg-[#6e507b]"
            : "bg-[#302d33] hover:bg-[#403c43]"
        }`}
      >
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8m-4-4v4m-3-9 3-3 3 3m-3-3v6" />
        </svg>
        {presentationRequested
          ? "Demande envoyée"
          : screenShareEnabled
            ? "Arrêter le partage"
              : "Partager l’écran"}
      </button>
      <span className="mx-1 hidden h-8 w-px bg-white/15 sm:block" />
      <button
        type="button"
        onClick={onLeave}
        className="flex min-h-12 min-w-[92px] flex-col items-center justify-center gap-1 rounded-full bg-[#d93045] px-5 text-[10px] font-extrabold text-white transition hover:bg-[#ee4055]"
      >
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 9c4.8-4 13.2-4 18 0l-1.6 5a1 1 0 0 1-1.4.6l-2.5-1.3a3 3 0 0 0-3 0L8 14.6a1 1 0 0 1-1.4-.6L5 9" />
        </svg>
        Quitter
      </button>
    </footer>
  );
}

export default LiveRoomControls;
