import AppIcon, { type AppIconName } from "../../../components/appIcon";

const benefits = [
  {
    number: "01",
    title: "Choisir avec confiance",
    text: "Consultez les cours disponibles et leur contenu avant de décider par quoi commencer.",
    icon: "search",
  },
  {
    number: "02",
    title: "Avancer étape par étape",
    text: "Les formations sont structurées pour vous permettre d’aborder les notions progressivement.",
    icon: "arrow-up-right",
  },
  {
    number: "03",
    title: "Retrouver son espace",
    text: "Après connexion, retrouvez votre espace d’apprentissage et vos formations.",
    icon: "sparkles",
  },
] as const satisfies ReadonlyArray<{
  number: string;
  title: string;
  text: string;
  icon: AppIconName;
}>;

function HomeBenefitsSection() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mb-8 max-w-[700px] sm:mb-10">
        <p className="text-[9px] font-extrabold uppercase tracking-[2px] text-[#76243E]">
          Ce que nous voulons vous apporter
        </p>
        <h2 className="mt-3 font-serif text-[32px] leading-tight tracking-[-.5px] sm:text-[43px]">
          Un espace pour apprendre sans perdre de vue l’essentiel.
        </h2>
        <p className="mt-4 max-w-[620px] text-sm leading-7 text-[#756a6f]">
          Une bonne expérience d’apprentissage doit vous donner envie
          d’avancer, mais aussi vous aider à savoir où vous en êtes. Nous
          avons imaginé la plateforme autour de ces besoins.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {benefits.map((benefit) => (
          <article
            key={benefit.number}
            className="group rounded-[20px] border border-[#eee5e6] bg-white p-6 transition hover:-translate-y-1 hover:border-[#dfc2cb] hover:shadow-[0_20px_50px_-35px_rgba(74,16,37,.4)] sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-3xl italic text-[#d3a6b2]">
                {benefit.number}
              </span>
              <span className="grid size-11 place-items-center rounded-[14px] bg-[#FCE8EF] text-xl text-[#76243E] transition group-hover:bg-[#76243E] group-hover:text-white">
                <AppIcon name={benefit.icon} className="size-5" />
              </span>
            </div>
            <h3 className="mt-7 text-sm font-extrabold">{benefit.title}</h3>
            <p className="mt-2 text-xs leading-6 text-[#756a6f] sm:text-[13px]">
              {benefit.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HomeBenefitsSection;
