import { Link, Outlet, useLocation } from "react-router-dom";

function AuthLayout() {
  const isRegistration = useLocation().pathname === "/inscription";

  return (
    <main className="login-screen relative isolate h-[100svh] overflow-hidden bg-[#050508] px-3 py-3 text-white sm:px-5 sm:py-5 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="login-glow absolute -left-36 top-[12%] size-80 rounded-full bg-[#4A1025]/40 blur-[110px]" />
        <div className="login-glow absolute -bottom-36 -right-32 size-96 rounded-full bg-[#D98DA3]/10 blur-[130px]" />
        <div className="login-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(5,5,8,.72)_78%)]" />
      </div>

      <img
        src="/images/home-learning.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-20 lg:hidden"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[#050508]/65 lg:hidden"
        aria-hidden="true"
      />

      <svg
        className="login-wave pointer-events-none absolute inset-0 z-[1] h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="login-wave-halo"
          d="M-100 620C130 450 260 780 480 620S740 390 930 560s290 250 610-40"
        />
        <path
          className="login-wave-line"
          d="M-100 620C130 450 260 780 480 620S740 390 930 560s290 250 610-40"
        />
        <path
          className="login-wave-core"
          d="M-100 620C130 450 260 780 480 620S740 390 930 560s290 250 610-40"
        />
      </svg>

      <Link
        to="/"
        className="login-back group absolute left-4 top-3 z-20 inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 text-[10px] font-bold text-white/90 shadow-lg backdrop-blur-xl transition hover:border-[#D98DA3]/50 hover:bg-white/[0.12] sm:left-7 sm:top-5 sm:min-h-10 sm:px-4 sm:text-xs lg:left-10 lg:top-7"
      >
        <svg
          className="size-4 transition-transform group-hover:-translate-x-0.5"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M19 12H5m7 7-7-7 7-7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Retour à l’accueil
      </Link>

      <div
        className={`login-layout auth-layout relative z-10 mx-auto grid h-full w-full max-w-[1320px] grid-cols-1 items-center px-1 pt-12 pb-1 sm:px-6 sm:pt-14 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:pt-10 lg:pb-2 ${
          isRegistration ? "auth-layout--register" : ""
        }`}
      >
        <div className="auth-form-side">
          <Outlet />
        </div>

        <figure
          className="login-visual-panel relative hidden h-full min-h-0 overflow-hidden rounded-[34px] border border-white/15 shadow-[0_30px_100px_rgba(0,0,0,.45)] lg:block"
          aria-labelledby="login-visual-title"
        >
          <img
            src="/images/home-learning.jpg"
            alt="Des apprenantes échangent autour d’un ordinateur"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#10070c]/95 via-[#10070c]/20 to-[#10070c]/10"
            aria-hidden="true"
          />
          <figcaption className="absolute inset-x-0 bottom-0 p-10 xl:p-14">
            <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[2.4px] text-[#f0b4c5]">
              Apprendre. Évoluer. Réussir.
            </p>
            <h2
              id="login-visual-title"
              className="max-w-[520px] font-serif text-4xl font-medium leading-tight tracking-[-1px] text-white xl:text-[52px]"
            >
              Votre prochaine compétence commence ici.
            </h2>
            <p className="mt-4 max-w-[430px] text-sm leading-6 text-white/75">
              Retrouvez vos formations et avancez, un apprentissage à la fois.
            </p>
            <div className="mt-7 flex items-center gap-3 text-xs font-semibold text-white/80">
              <span className="h-px w-8 bg-[#D98DA3]" />
              Online Courses
            </div>
          </figcaption>
        </figure>
      </div>
    </main>
  );
}

export default AuthLayout;
