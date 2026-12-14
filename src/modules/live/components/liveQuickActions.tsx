import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppIcon from "../../../components/appIcon";
import type { Course } from "../../courses/courses.interfaces";

interface LiveQuickActionsProps {
  course: Pick<Course, "id" | "title">;
}

function LiveQuickActions({ course }: LiveQuickActionsProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function goToMeetCreation(mode: "instant" | "schedule") {
    setMenuOpen(false);
    navigate(`/course/${course.id}/live/new?mode=${mode}`);
  }

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#171518] px-5 text-xs font-bold text-white shadow-lg transition hover:bg-black"
      >
        <svg
          className="size-4 text-[#E8A6B7]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="6" width="14" height="12" rx="2" />
          <path d="m16 10 6-3v10l-6-3" />
        </svg>
        Créer un live
        <AppIcon name="arrow-down" className="size-3" />
      </button>

      {menuOpen && (
        <div className="absolute bottom-full right-0 z-30 mb-2 w-64 overflow-hidden rounded-2xl border border-[#eee7e9] bg-white p-1.5 text-[#171518] shadow-2xl">
          <button
            type="button"
            onClick={() => goToMeetCreation("instant")}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-xs font-bold transition hover:bg-[#FCE8EF] hover:text-[#76243E]"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#76243E] text-white">
              <AppIcon name="play" className="size-4" />
            </span>
            <span>
              <span className="block">Démarrer un live instantané</span>
              <span className="mt-0.5 block text-[10px] font-normal text-[#827c80]">
                Pré-salle Google Meet puis lancement
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => goToMeetCreation("schedule")}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-xs font-bold transition hover:bg-[#FCE8EF] hover:text-[#76243E]"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#FCE8EF] text-[#76243E]">
              <AppIcon name="clock" className="size-4" />
            </span>
            <span>
              <span className="block">Planifier pour plus tard</span>
              <span className="mt-0.5 block text-[10px] font-normal text-[#827c80]">
                Choisir la date et l’heure
              </span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export default LiveQuickActions;
