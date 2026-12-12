interface BrandLogoProps {
  compact?: boolean;
  tone?: "dark" | "light";
}

function BrandLogo({ compact = false, tone = "light" }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-[13px] border border-[#86d6c5]/20 bg-[#243746] text-white shadow-md shadow-black/20">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 6.5c-2.3-1.7-5.3-2.1-8-1.2v13.2c2.7-.9 5.7-.5 8 1.2m0-13.2c2.3-1.7 5.3-2.1 8-1.2v13.2c-2.7-.9-5.7-.5-8 1.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m14.5 12.6 1.3 1.3 2.5-2.7"
            stroke="#a8e8d0"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={compact ? "max-md:hidden" : undefined}>
        <strong className="block text-[14px] font-black tracking-[-.35px]">
          Let&apos;s Work
        </strong>
        <span
          className={`mt-1 block text-[8px] font-semibold tracking-[1.45px] ${
            tone === "dark" ? "text-[#b8a9b0]" : "text-[#827c80]"
          }`}
        >
          LEARN · CREATE · GROW
        </span>
      </span>
    </span>
  );
}

export default BrandLogo;
