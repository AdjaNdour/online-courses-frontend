import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppIcon from "../../components/appIcon";
import Button from "../../components/button";
import ErrorMessage from "../../components/errorMessage";
import { useApiError } from "../../hooks/useApiError";
import { post } from "../../modules/api";
import { UserConnect } from "../auth/auth.interfaces";
import { formatLiveDate, loadPlatformLives } from "../live/liveService";
import type { PlatformLiveItem } from "../live/lives.interfaces";

function Header(user: UserConnect) {
  const nav = useNavigate();
  const { error, handleError, clearError } = useApiError();
  const [notifOpen, setNotifOpen] = useState(false);
  const [lives, setLives] = useState<PlatformLiveItem[]>([]);

  const firstName = user.name.trim().split(/\s+/)[0] || "Bienvenue";
  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const roleLabel = {
    admin: "Administration",
    teacher: "Espace professeur",
    learner: "Espace apprenant",
  }[user.role];
  const today = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  // Charge les lives de la plateforme pour notifier tous les apprenants
  useEffect(() => {
    if (!localStorage.getItem("access_token")) return;
    let active = true;

    async function fetchNotifications() {
      try {
        const items = await loadPlatformLives();
        if (active) setLives(items);
      } catch {
        // Silencieux dans l'en-tête pour ne pas gêner la navigation
      }
    }

    void fetchNotifications();
    const intervalId = window.setInterval(() => {
      void fetchNotifications();
    }, 20000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  async function logout() {
    clearError();

    try {
      const refreshToken = localStorage.getItem("refresh_token");

      await post({ refresh_token: refreshToken }, "auth/logout");
      localStorage.clear();
      await nav("/");
    } catch (error) {
      handleError(error);
    }
  }

  function openLiveFromNotif(item: PlatformLiveItem) {
    setNotifOpen(false);
    if (
      item.isCreator ||
      (item.session.accessType === "enrolled" && item.isEnrolled)
    ) {
      nav(`/course/${item.course.id}/live/${item.session.id}`, {
        state: { session: item.session },
      });
      return;
    }
    if (item.session.accessType === "enrolled" && !item.isEnrolled) {
      nav("/lives");
      return;
    }
    nav(`/live/join/${encodeURIComponent(item.session.slug)}`);
  }

  return (
    <>
      <header className="app-header flex min-h-[88px] items-center justify-between gap-4 border-b border-[#ebe8e8] max-sm:min-h-[68px] max-sm:gap-2">
        <div className="min-w-0">
          <h1 className="mt-1 truncate text-base font-black text-[#171518] sm:text-lg">
            Bonjour, {firstName}
          </h1>
          <p className="mt-0.5 text-[10px] text-[#827c80] max-sm:hidden">
            Votre espace pour apprendre, créer et avancer.
          </p>
        </div>

        <div className="relative flex shrink-0 items-center gap-2 max-sm:gap-1.5">
          <time className="mr-1 hidden text-[10px] font-semibold capitalize text-[#827c80] lg:block">
            {today}
          </time>
          <div
            className="app-header-profile flex min-h-[38px] items-center gap-2 rounded-full border border-[#ebe8e8] bg-white py-[3px] pl-1 pr-3 max-sm:pr-1"
            aria-label={`Compte de ${user.name}, ${roleLabel}`}
          >
            <span
              className="grid size-[29px] shrink-0 place-items-center rounded-full bg-[#FCE8EF] text-[10px] font-extrabold text-[#76243E]"
              aria-hidden="true"
            >
              {initials || "LW"}
            </span>
            <span className="max-w-[150px] max-sm:hidden">
              <span className="block truncate text-[10px] font-bold text-[#171518]">
                {user.name}
              </span>
              <span className="block text-[8px] font-semibold text-[#827c80]">
                {roleLabel}
              </span>
            </span>
          </div>
          <button
            className="relative grid size-[38px] shrink-0 place-items-center rounded-[11px] border border-[#ebe8e8] bg-white text-[#655d61] transition hover:border-[#D98DA3] max-sm:size-[35px]"
            id="notificationButton"
            type="button"
            onClick={() => setNotifOpen((open) => !open)}
            aria-expanded={notifOpen}
            aria-label={`Notifications (${lives.length} lives disponibles)`}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {lives.length > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-[17px] h-[17px] place-items-center rounded-full bg-[#76243E] px-1 text-[9px] font-extrabold text-white">
                {lives.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="workspace-card absolute right-0 top-full z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-[#eee7e9] bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#eee7e9] px-4 py-3">
                <p className="text-xs font-extrabold">Lives sur la plateforme</p>
                <Link
                  to="/lives"
                  onClick={() => setNotifOpen(false)}
                  className="text-[10px] font-bold text-[#76243E] no-underline hover:underline"
                >
                  Tout voir
                  <AppIcon name="arrow-right" className="ml-1 inline size-3" />
                </Link>
              </div>
              {lives.length === 0 ? (
                <p className="p-4 text-center text-xs text-[#827c80]">
                  Aucun live en cours ou programmé.
                </p>
              ) : (
                <ul className="max-h-72 divide-y divide-[#f3eef0] overflow-y-auto">
                  {lives.slice(0, 6).map((item) => (
                    <li key={item.session.id}>
                      <button
                        type="button"
                        onClick={() => openLiveFromNotif(item)}
                        className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition hover:bg-[#FCE8EF]/50"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`size-2 rounded-full ${
                                item.session.status === "live"
                                  ? "animate-pulse bg-red-600"
                                  : "bg-[#76243E]"
                              }`}
                            />
                            <p className="truncate text-xs font-bold">
                              {item.session.title}
                            </p>
                          </div>
                          <p className="mt-1 truncate text-[10px] text-[#827c80]">
                            {item.course.title} ·{" "}
                            {formatLiveDate(item.session.scheduledAt)}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#FCE8EF] px-2 py-1 text-[9px] font-bold text-[#76243E]">
                          {item.isCreator ||
                          item.session.accessType === "public" ||
                          (item.session.accessType === "enrolled" &&
                            item.isEnrolled)
                            ? "Entrer"
                            : item.session.accessType === "enrolled"
                              ? "Inscrits"
                              : "Demander"}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {localStorage.length === 0 ? (
            <Button libelle="login" event={() => nav("/login")} />
          ) : (
            <Button libelle="Déconnexion" event={() => logout()} />
          )}
        </div>
      </header>
      <ErrorMessage message={error} />
    </>
  );
}

export default Header;
