import type { ReactNode } from "react";

export type AppIconName =
  | "applause"
  | "arrow-down"
  | "arrow-right"
  | "arrow-up-right"
  | "book"
  | "chart"
  | "check"
  | "clock"
  | "code"
  | "heart"
  | "lightbulb"
  | "pencil"
  | "play"
  | "search"
  | "sparkles"
  | "target"
  | "thumbs-up"
  | "users"
  | "video";

const iconArtwork: Record<AppIconName, ReactNode> = {
  applause: (
    <>
      <path d="M8 13V5a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v3-2a1.5 1.5 0 0 1 3 0v4h.3a3 3 0 0 1 2.9 3.8l-.4 1.3a4 4 0 0 1-3.8 2.9h-3.5a4 4 0 0 1-2.8-1.2L7 18.5a2 2 0 0 1 1-3.4Z" />
      <path d="m3 5 2-2m-3 7h3m12-6 2-2m1 8h2" />
    </>
  ),
  "arrow-down": <path d="M12 5v14m7-7-7 7-7-7" />,
  "arrow-right": <path d="M5 12h14m-6-6 6 6-6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3Z" />
      <path d="M8 7h8m-8 4h7" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-5 5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  code: <path d="m8 17-5-5 5-5m8 10 5-5-5-5m-3-7-2 14" />,
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
  ),
  lightbulb: (
    <>
      <path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.6.4 1 1 1 1.8h6c0-.8.4-1.4 1-1.8A7 7 0 0 0 12 2Z" />
      <path d="M12 6v3m-2 1 2 2 2-2" />
    </>
  ),
  pencil: (
    <>
      <path d="m16 5 3 3M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" />
      <path d="m14 7 3 3" />
    </>
  ),
  play: <path d="m8 5 11 7-11 7V5Z" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.2 4.2" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14ZM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8L5 2Z" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  "thumbs-up": (
    <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 5-8a3 3 0 0 1 2 3v4h4.5a2.5 2.5 0 0 1 2.4 3.2l-1.8 7a2.5 2.5 0 0 1-2.4 1.8H7" />
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.9m-1-12.9a4 4 0 0 1 0 7.8" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10 5-3v10l-5-3" />
    </>
  ),
};

interface AppIconProps {
  name: AppIconName;
  className?: string;
}

function AppIcon({ name, className = "size-4" }: AppIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconArtwork[name]}
    </svg>
  );
}

export default AppIcon;
