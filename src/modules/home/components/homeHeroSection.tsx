import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";

function HomeHeroSection() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 pb-14 pt-7 sm:px-8 sm:pb-20 sm:pt-10 lg:px-10 lg:pb-24">
      <div className="relative mx-auto max-w-[1320px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[420px] xl:block"
        >
          <div className="floating-photo absolute left-[3%] top-3 size-[132px] -rotate-6 rounded-full border border-white/90 bg-white/80 p-1 shadow-[0_0_0_1px_rgba(118,36,62,0.18),0_0_24px_rgba(217,141,163,0.42),0_12px_30px_rgba(74,16,37,0.14)]">
            <img
              src="/images/home-learning-card.jpg"
              alt=""
              className="size-full rounded-full border border-[#D98DA3]/60 object-cover"
            />
          </div>
          <div className="floating-photo absolute right-[2%] top-[150px] size-[144px] rotate-6 rounded-full border border-white/90 bg-white/80 p-1 shadow-[0_0_0_1px_rgba(118,36,62,0.18),0_0_26px_rgba(217,141,163,0.45),0_12px_30px_rgba(74,16,37,0.14)] [animation-delay:-2s]">
            <img
              src="/images/home-development.jpg"
              alt=""
              className="size-full rounded-full border border-[#D98DA3]/60 object-cover"
            />
          </div>
          <div className="floating-photo absolute left-[6%] top-[300px] size-[108px] rotate-3 rounded-full border border-white/90 bg-white/80 p-1 shadow-[0_0_0_1px_rgba(118,36,62,0.18),0_0_22px_rgba(217,141,163,0.4),0_12px_28px_rgba(74,16,37,0.12)] [animation-delay:-4s]">
            <img
              src="/images/home-creative.jpg"
              alt=""
              className="size-full rounded-full border border-[#D98DA3]/60 object-cover"
            />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[900px] text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C1CC] bg-[#FFF8FA] px-3.5 py-2 text-[9px] font-extrabold uppercase tracking-[1.7px] text-[#76243E] shadow-sm sm:text-[10px]">
            <span className="size-1.5 rounded-full bg-[#D98DA3]" />
            Grandir commence par apprendre
          </p>
          <h1 className="mx-auto max-w-[850px] font-serif text-[43px] font-bold leading-[1.04] tracking-[-1.4px] sm:text-[58px] lg:text-[67px]">
            Apprendre pour aujourd’hui.
            <span className="mt-1 block italic text-[#76243E]">
              Grandir pour demain.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-[700px] text-sm leading-7 text-[#62575c] sm:text-base sm:leading-8">
            Online Courses réunit des cours pour découvrir de nouvelles idées,
            développer vos compétences et apprendre à votre rythme.
          </p>
          <div className="mx-auto mt-8 flex max-w-[700px] flex-col items-center justify-between gap-4 rounded-[18px] border border-[#eee5e6] bg-white p-3 shadow-[0_14px_45px_-35px_rgba(74,16,37,.45)] sm:flex-row sm:pl-5">
            <div className="flex items-center gap-3 text-left">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FCE8EF] text-2xl text-[#76243E]" aria-hidden="true">
                <AppIcon name="search" className="size-5" />
              </span>
              <span>
                <strong className="block text-xs font-extrabold text-[#171518]">
                  Votre prochaine découverte commence ici
                </strong>
                <span className="mt-1 block text-[10px] leading-4 text-[#756a6f]">
                  Explorez les cours et choisissez votre prochain sujet.
                </span>
              </span>
            </div>
            <Link
              to="/catalogue"
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-3 rounded-[12px] bg-[#76243E] px-5 text-xs font-extrabold text-white no-underline shadow-lg shadow-[#76243E]/20 transition hover:-translate-y-0.5 hover:bg-[#4A1025] sm:w-auto sm:rounded-full sm:text-sm"
            >
              Voir les cours disponibles
              <AppIcon name="arrow-right" className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-9 w-full max-w-[1180px]">
        <div className="absolute -right-7 -top-8 size-36 rounded-full bg-[#edd3d9] blur-3xl" />
        <div className="absolute -bottom-8 -left-7 size-40 rounded-full bg-[#F3DDE4] blur-3xl" />
        <div className="relative h-[310px] overflow-hidden rounded-[26px_80px_26px_26px] bg-[#F3E8EB] shadow-[0_30px_75px_-35px_rgba(74,16,37,.4)] sm:h-[430px] sm:rounded-[34px_110px_34px_34px]">
          <img
            src="/images/home-learning.jpg"
            alt="Trois femmes échangent autour d’un ordinateur dans un espace lumineux"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171518]/45 via-transparent to-white/10" />
          <span className="absolute right-5 top-5 rounded-full border border-white/60 bg-[#FFF8FA]/90 px-3 py-2 text-[9px] font-bold uppercase tracking-[1.2px] text-[#76243E] shadow-sm backdrop-blur sm:right-7 sm:top-7">
            Apprendre, partager, grandir
          </span>
          <div className="absolute bottom-4 left-4 right-4 rounded-[17px] border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-auto sm:max-w-[360px] sm:p-5">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FCE8EF] text-[#76243E]">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </span>
              <span>
                <strong className="block text-xs font-extrabold text-[#171518]">
                  Votre prochain déclic commence ici.
                </strong>
                <span className="mt-1.5 block text-[10px] leading-5 text-[#756a6f]">
                  Apprenez quelque chose de nouveau, puis voyez où cela vous mène.
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 text-center">
        <a
          href="#mission"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#51484d] no-underline transition hover:text-[#76243E]"
        >
          Découvrir notre mission
          <AppIcon name="arrow-down" className="size-3.5" />
        </a>
      </div>
      <div className="mx-auto mt-5 flex max-w-[900px] flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-[#e9e1e1] pt-5 text-[10px] font-semibold text-[#6f6268] sm:text-[11px]">
        <span className="inline-flex items-center gap-2">
          <AppIcon name="check" className="size-3.5 text-[#10B981]" /> En ligne
        </span>
        <span className="inline-flex items-center gap-2">
          <AppIcon name="check" className="size-3.5 text-[#10B981]" /> À votre rythme
        </span>
        <span className="inline-flex items-center gap-2">
          <AppIcon name="check" className="size-3.5 text-[#10B981]" /> Un espace personnel
        </span>
      </div>
    </section>
  );
}

export default HomeHeroSection;
