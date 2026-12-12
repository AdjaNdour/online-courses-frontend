interface ButtonInterface {
  libelle: string;
  event: ()=>void;
}

function Button(data: ButtonInterface) {
  return (
    <button
      onClick={() => data.event()}
      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[10px] border border-[#76243E] bg-[#76243E] px-[15px] text-[11px] font-bold text-white transition hover:-translate-y-px hover:bg-[#4A1025]"
      id="resumeButton"
      type="button"
    >
      {data.libelle}
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 12h14m-6-6 6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default Button;
