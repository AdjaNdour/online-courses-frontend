import type { FormEvent } from "react";
import type { LiveAccessType } from "../lives.interfaces";

const ACCESS_OPTIONS: {
  value: LiveAccessType;
  title: string;
  detail: string;
}[] = [
  {
    value: "private",
    title: "Privé",
    detail: "Chaque apprenant attend votre autorisation.",
  },
  {
    value: "public",
    title: "Public",
    detail: "Tous les apprenants peuvent entrer directement.",
  },
  {
    value: "enrolled",
    title: "Inscrits seulement",
    detail: "Réservé aux apprenants inscrits à ce cours.",
  },
];

interface LiveScheduleFormProps {
  mode: "instant" | "schedule";
  title: string;
  description: string;
  accessType: LiveAccessType;
  scheduledAt: string;
  submitting: boolean;
  canSubmit: boolean;
  onModeChange: (mode: "instant" | "schedule") => void;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onAccessTypeChange: (value: LiveAccessType) => void;
  onScheduledAtChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function LiveScheduleForm({
  mode,
  title,
  description,
  accessType,
  scheduledAt,
  submitting,
  canSubmit,
  onModeChange,
  onTitleChange,
  onDescriptionChange,
  onAccessTypeChange,
  onScheduledAtChange,
  onSubmit,
}: LiveScheduleFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="workspace-card rounded-[28px] border p-6 shadow-sm"
    >
      {/* Choix Google Meet : lancer tout de suite ou planifier */}
      <div className="workspace-soft grid grid-cols-2 gap-1.5 rounded-full border p-1">
        <button
          type="button"
          onClick={() => onModeChange("instant")}
          className={`rounded-full px-3 py-2 text-xs font-bold transition ${
            mode === "instant"
              ? "bg-[#76243E] text-white shadow-sm"
              : "text-[#827c80] hover:text-[#171518]"
          }`}
        >
          Lancer maintenant
        </button>
        <button
          type="button"
          onClick={() => onModeChange("schedule")}
          className={`rounded-full px-3 py-2 text-xs font-bold transition ${
            mode === "schedule"
              ? "bg-[#76243E] text-white shadow-sm"
              : "text-[#827c80] hover:text-[#171518]"
          }`}
        >
          Planifier
        </button>
      </div>

      <h2 className="mt-5 text-2xl font-black text-[#171518]">
        {mode === "instant" ? "Prêt à démarrer ?" : "Planifier un live"}
      </h2>
      <p className="workspace-muted mt-1 text-xs leading-5">
        {mode === "instant"
          ? "La salle vidéo s’ouvre immédiatement avec votre caméra et votre micro."
          : "Programmez la date et l’heure pour prévenir tous les apprenants."}
      </p>

      <label className="mt-5 grid gap-2 text-xs font-bold text-[#655d61]">
        Titre du live
        <input
          required
          minLength={2}
          maxLength={160}
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          className="workspace-field rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-[#76243E]"
        />
      </label>

      <label className="mt-4 grid gap-2 text-xs font-bold text-[#655d61]">
        Description
        <textarea
          required
          minLength={3}
          maxLength={2000}
          rows={3}
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
          placeholder="Présentez le sujet et ce que les apprenants vont découvrir..."
          className="workspace-field resize-y rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-[#76243E]"
        />
      </label>

      <fieldset className="mt-4 grid gap-2">
        <legend className="mb-2 text-xs font-bold text-[#655d61]">
          Qui peut rejoindre ce live ?
        </legend>
        {ACCESS_OPTIONS.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
              accessType === option.value
                ? "border-[#76243E] bg-[#FCE8EF]/60"
                : "workspace-field"
            }`}
          >
            <input
              type="radio"
              name="live-access-type"
              value={option.value}
              checked={accessType === option.value}
              onChange={() => onAccessTypeChange(option.value)}
              className="mt-0.5 accent-[#76243E]"
            />
            <span>
              <span className="block text-xs font-bold text-[#30252a]">
                {option.title}
              </span>
              <span className="mt-0.5 block text-[10px] font-normal leading-4 text-[#827c80]">
                {option.detail}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      {mode === "schedule" && (
        <label className="mt-4 grid gap-2 text-xs font-bold text-[#655d61]">
          Date et heure
          <input
            required
            type="datetime-local"
            min={new Date().toISOString().slice(0, 16)}
            value={scheduledAt}
            onChange={(event) => onScheduledAtChange(event.target.value)}
            className="workspace-field rounded-xl border px-3.5 py-3 text-sm outline-none focus:border-[#76243E]"
          />
        </label>
      )}

      <div className="workspace-soft mt-5 rounded-2xl border p-4 text-xs leading-5 text-[#75686d]">
        Le live apparaîtra dans l’espace de tous les apprenants. Ils peuvent
        aussi coller le lien du live dans l’onglet « Lives ».
      </div>

      <button
        type="submit"
        disabled={!canSubmit || submitting}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#76243E] px-5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#8b2c4b] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting
          ? mode === "instant"
            ? "Ouverture de la salle..."
            : "Planification..."
          : mode === "instant"
            ? "Lancer le live maintenant"
            : "Planifier le live"}
      </button>
    </form>
  );
}

export default LiveScheduleForm;
