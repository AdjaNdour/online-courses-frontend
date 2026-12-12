import type { InputHTMLAttributes } from "react";

type AuthFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  error?: string;
  id: string;
  icon: "email" | "lock" | "phone" | "user";
  label: string;
};

function AuthField({ error, icon, label, ...inputProps }: AuthFieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={inputProps.id}
        className="block pl-1 text-[10px] font-bold uppercase tracking-[1.4px] text-white/75"
      >
        {label}
      </label>
      <div className="relative">
        <svg
          className="login-icon absolute left-4 top-1/2 size-[17px] -translate-y-1/2 text-white/45"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {icon === "email" && (
            <>
              <rect
                x="3.5"
                y="5"
                width="17"
                height="14"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="m5 7 7 5.5L19 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}
          {icon === "lock" && (
            <>
              <rect
                x="4"
                y="10"
                width="16"
                height="11"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </>
          )}
          {icon === "phone" && (
            <path
              d="M7.2 3.8h2.4l1.2 4.1-1.7 1.7a14.5 14.5 0 0 0 5.3 5.3l1.7-1.7 4.1 1.2v2.4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5.2 6a2 2 0 0 1 2-2.2Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {icon === "user" && (
            <>
              <circle
                cx="12"
                cy="8"
                r="3.5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M5 20a7 7 0 0 1 14 0"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
        <input
          {...inputProps}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputProps.id}-error` : undefined}
          className={`login-field h-11 w-full rounded-full border bg-black/25 pl-11 pr-5 text-sm text-white outline-none transition placeholder:text-white/35 focus:bg-black/35 focus:ring-4 focus:ring-[#76243E]/25 ${
            error
              ? "border-[#EF4444]/80 focus:border-[#EF4444]"
              : "border-white/20 focus:border-[#D98DA3]/80"
          }`}
        />
      </div>
      {error && (
        <p
          id={`${inputProps.id}-error`}
          className="pl-1 text-[10px] leading-4 text-[#ff9da7]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default AuthField;
