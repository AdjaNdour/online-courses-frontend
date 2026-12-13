import { useNavigate } from "react-router-dom";
import Button from "../../components/button";
import ErrorMessage from "../../components/errorMessage";
import { useApiError } from "../../hooks/useApiError";
import { post } from "../../modules/api";
import { UserConnect } from "../auth/auth.interfaces";

function Header(user: UserConnect) {
  const nav = useNavigate();
  const { error, handleError, clearError } = useApiError();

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
