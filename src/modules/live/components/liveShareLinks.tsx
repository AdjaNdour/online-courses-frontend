import { useState } from "react";
import type { LiveSession } from "../lives.interfaces";

interface LiveShareLinksProps {
  session: LiveSession;
}

function LiveShareLinks({ session }: LiveShareLinksProps) {
  const [copied, setCopied] = useState("");
  const inviteUrl = `${window.location.origin}/live/join/${encodeURIComponent(session.slug)}`;

  async function copyLink(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("Copie indisponible");
    }
  }

  return (
    <div className="live-share-links mt-5 rounded-2xl border p-4">
      <p className="text-xs font-bold">Lien à partager aux apprenants</p>
      <p className="live-share-muted mt-1 text-[10px] leading-5">
        {session.accessType === "private"
          ? "Les apprenants qui ouvrent ce lien attendront votre autorisation."
          : session.accessType === "public"
            ? "Tous les apprenants connectés pourront entrer directement."
            : "Seuls les apprenants inscrits à ce cours pourront entrer."}
      </p>
      <div className="live-share-entry mt-3 rounded-xl border p-3">
        <p className="live-share-url break-all text-[10px]">{inviteUrl}</p>
        <button
          type="button"
          onClick={() => void copyLink("Lien du live copié", inviteUrl)}
          className="live-share-button mt-2 rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold"
        >
          Copier le lien
        </button>
      </div>
      {copied && (
        <p className="live-share-muted mt-2 text-[10px]" role="status">
          {copied}
        </p>
      )}
    </div>
  );
}

export default LiveShareLinks;
