import AppIcon from "../../../components/appIcon";

function HomeMissionSection() {
  return (
    <section
      id="mission"
      className="border-y border-[#e4ece3] bg-[#F5F8F4] text-[#171518]"
    >
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20 lg:px-10 lg:py-24">
        <div>
          <p className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[2px] text-[#14532D]">
            <span className="h-px w-5 bg-[#14532D]" aria-hidden="true" />
            Notre mission
          </p>
          <h2 className="mt-4 max-w-[460px] font-serif text-[34px] leading-tight text-[#242124] sm:text-[44px]">
            Rendre l’apprentissage plus simple, plus clair et plus proche de vous.
          </h2>
        </div>
        <div className="max-w-[680px]">
          <p className="text-sm leading-7 text-[#51484d] sm:text-base sm:leading-8">
            Nous pensons que chacun devrait pouvoir apprendre quelque chose
            de nouveau sans avoir à bouleverser toute sa vie. C’est pourquoi
            Online Courses rassemble les formations dans un même endroit,
            avec des programmes organisés en modules et en leçons.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#655d61] sm:text-base sm:leading-8">
            Notre objectif est de vous aider à passer de l’envie à l’action :
            trouver un sujet, comprendre ce que vous allez apprendre, puis
            avancer progressivement. Pas besoin d’aller vite. L’essentiel
            est de pouvoir commencer et de revenir à votre parcours quand
            vous êtes prêt.
          </p>
          <a
            href="#parcours"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#14532D]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#14532D] no-underline transition hover:border-[#14532D] hover:bg-[#14532D] hover:text-white"
          >
            Voir comment ça fonctionne
            <AppIcon name="arrow-right" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default HomeMissionSection;
