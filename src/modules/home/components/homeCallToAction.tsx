import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";

function HomeCallToAction() {
  return (
    <section className="px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[26px] bg-[#171518] px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
        <div className="absolute -right-12 -top-32 size-80 rounded-full border border-white/10 shadow-[0_0_0_35px_rgba(255,255,255,.025),0_0_0_70px_rgba(255,255,255,.02)]" />
        <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <div className="max-w-[720px]">
            <p className="text-[9px] font-extrabold uppercase tracking-[2px] text-[#e2a8b8]">
              La suite commence avec vous
            </p>
            <h2 className="mt-3 font-serif text-[30px] leading-tight sm:text-[42px]">
              Le meilleur moment pour apprendre quelque chose de nouveau ?
              Maintenant.
            </h2>
            <p className="mt-3 text-xs leading-6 text-white/70 sm:text-sm">
              Faites le premier pas : parcourez les formations et choisissez
              celle qui vous donne envie d’avancer.
            </p>
          </div>
          <Link
            to="/catalogue"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-[#FCE8EF] px-6 text-xs font-extrabold text-[#76243E] no-underline transition hover:bg-[#F3DDE4]"
          >
            Voir les cours
            <AppIcon name="arrow-right" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeCallToAction;
