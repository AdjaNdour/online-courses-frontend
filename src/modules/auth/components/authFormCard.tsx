import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";

interface AuthFormCardProps {
  children: ReactNode;
  compact?: boolean;
  description: string;
  footerLink: string;
  footerPrompt: string;
  footerTo: string;
  title: string;
}

function AuthFormCard({ children, compact = false, description, 
                      footerLink, footerPrompt, footerTo, title}: AuthFormCardProps) {
  return (
    <section
      className={`login-card ${compact ? "auth-card--compact" : ""} relative mx-auto w-full max-w-[500px] overflow-hidden rounded-[26px] border border-white/20 bg-white/[0.09] px-6 py-6 shadow-[0_25px_100px_rgba(0,0,0,.65),0_0_55px_rgba(118,36,62,.18)] backdrop-blur-2xl sm:rounded-[30px] sm:px-9 sm:py-7 lg:px-10 lg:py-8`}
    >
      <div
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
        aria-hidden="true"
      />

      <header className="flex flex-col items-center text-center">
        <Link
          to="/"
          aria-label="Online Courses, accueil"
          className="login-brand group mb-3 grid size-11 place-items-center rounded-[15px] border border-white/15 bg-[#09090b] text-white shadow-[0_0_24px_rgba(118,36,62,.25)] transition hover:border-[#D98DA3]/50 sm:size-12"
        >
          <svg
            className="size-6"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12ZM4 16.5A2.5 2.5 0 0 1 6.5 14H20M8 7h8M8 10h6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <p className="text-[9px] font-extrabold uppercase tracking-[2px] text-white/50">
          Online Courses
        </p>
        <h1 className="mt-1 font-serif text-[28px] font-semibold tracking-[-.4px] text-white sm:text-[32px]">
          {title}
        </h1>
        <p className="mt-1 max-w-[360px] text-[11px] leading-4 text-white/60 sm:text-xs">
          {description}
        </p>
      </header>

      {children}

      <div className="login-after-form mt-4 border-t border-white/10 pt-4 text-center">
        <p className="text-[10px] leading-4 text-white/50">{footerPrompt}</p>
        <Link
          to={footerTo}
          className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#D98DA3] no-underline transition hover:gap-2.5 hover:text-white"
        >
          {footerLink}
          <AppIcon name="arrow-right" className="size-3.5" />
        </Link>
      </div>

      <p className="login-copyright mt-4 text-center text-[9px] tracking-wide text-white/35">
        © {new Date().getFullYear()} Online Courses
      </p>
    </section>
  );
}

export default AuthFormCard;
