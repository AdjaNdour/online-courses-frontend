import type { RefObject } from "react";

interface LiveDevicePreviewProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  teacherName: string;
  cameraEnabled: boolean;
  microphoneEnabled: boolean;
  onToggleCamera: () => void;
  onToggleMicrophone: () => void;
}

function LiveDevicePreview({
  videoRef,
  teacherName,
  cameraEnabled,
  microphoneEnabled,
  onToggleCamera,
  onToggleMicrophone,
}: LiveDevicePreviewProps) {
  return (
    <section className="overflow-hidden rounded-[28px] bg-[#202124] p-4 text-white shadow-2xl md:p-5">
      <div className="relative grid aspect-video min-h-[300px] place-items-center overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_top,#482231_0%,#251a20_52%,#161518_100%)]">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className={`absolute inset-0 h-full w-full object-cover -scale-x-100 ${
            cameraEnabled ? "" : "hidden"
          }`}
        />

        {!cameraEnabled && (
          <div className="relative z-10 flex flex-col items-center gap-3 text-center">
            <div className="grid size-24 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-[#76243E] to-[#4A1025] text-3xl font-extrabold text-white shadow-xl">
              {teacherName.slice(0, 1).toUpperCase() || "P"}
            </div>
            <p className="text-xs font-medium text-white/75">
              La caméra est désactivée
            </p>
          </div>
        )}

        {/* Badge d'état en haut à gauche façon Google Meet */}
        <span className="absolute left-4 top-4 z-10 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur">
          {teacherName} · Aperçu avant le live
        </span>

        {/* Boutons circulaires micro et caméra directement sur l'aperçu comme Google Meet */}
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          <button
            type="button"
            onClick={onToggleMicrophone}
            aria-label={microphoneEnabled ? "Couper le micro" : "Activer le micro"}
            title={microphoneEnabled ? "Couper le micro" : "Activer le micro"}
            className={`grid size-13 place-items-center rounded-full border transition shadow-lg ${
              microphoneEnabled
                ? "border-white/25 bg-black/45 text-white hover:bg-black/65"
                : "border-transparent bg-[#ea4335] text-white hover:bg-[#d93025]"
            }`}
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="2" width="6" height="12" rx="3" />
              <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8" />
              {!microphoneEnabled && <path d="m3 3 18 18" />}
            </svg>
          </button>

          <button
            type="button"
            onClick={onToggleCamera}
            aria-label={
              cameraEnabled ? "Désactiver la caméra" : "Activer la caméra"
            }
            title={
              cameraEnabled ? "Désactiver la caméra" : "Activer la caméra"
            }
            className={`grid size-13 place-items-center rounded-full border transition shadow-lg ${
              cameraEnabled
                ? "border-white/25 bg-black/45 text-white hover:bg-black/65"
                : "border-transparent bg-[#ea4335] text-white hover:bg-[#d93025]"
            }`}
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="6" width="13" height="12" rx="2" />
              <path d="m16 10 5-3v10l-5-3" />
              {!cameraEnabled && <path d="m3 3 18 18" />}
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-white/75">
        <span>
          Micro :{" "}
          <strong className="text-white">
            {microphoneEnabled ? "Activé" : "Coupé"}
          </strong>{" "}
          · Caméra :{" "}
          <strong className="text-white">
            {cameraEnabled ? "Activée" : "Coupée"}
          </strong>
        </span>
        <span className="text-[11px] text-[#E8A6B7]">
          Personne ne vous voit encore
        </span>
      </div>
    </section>
  );
}

export default LiveDevicePreview;
