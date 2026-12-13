import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";

const steps = [
  {
    number: "01",
    title: "Explorez",
    description:
      "Parcourez les formations et prenez le temps de choisir un sujet qui vous motive vraiment.",
  },
  {
    number: "02",
    title: "Apprenez",
    description:
      "Suivez le programme, avancez leçon après leçon et revenez sur les notions quand vous en avez besoin.",
  },
  {
    number: "03",
    title: "Progressez",
    description:
      "Connectez-vous pour retrouver votre espace et continuer votre parcours d’apprentissage.",
  },
];

function HomeStepsSection() {
  return (
    <section id="parcours" className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-[9px] font-extrabold uppercase tracking-[2px] text-[#76243E]">
            Votre parcours
          </p>
          <h2 className="mt-3 font-serif text-[34px] leading-tight sm:text-[44px]">
            Commencer est plus simple qu’on ne le croit.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#756a6f]">
            Vous n’avez pas besoin d’avoir tout planifié. Choisissez un
            premier cours qui vous intéresse, prenez connaissance de son
            programme et avancez à votre manière.
          </p>
          <Link
            to="/catalogue"
            className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#76243E] px-5 text-xs font-extrabold text-[#76243E] no-underline transition hover:bg-[#76243E] hover:text-white"
          >
            Commencer par explorer
            <AppIcon name="arrow-right" className="size-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="grid grid-cols-[52px_1fr] gap-4 rounded-[18px] border border-[#eee5e6] bg-white p-5 sm:grid-cols-[68px_1fr] sm:gap-5 sm:p-6"
            >
              <span className="grid size-12 place-items-center rounded-[15px] bg-[#FCE8EF] font-serif text-lg italic text-[#76243E] sm:size-14">
                {step.number}
              </span>
              <div>
                <h3 className="text-sm font-extrabold">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-6 text-[#756a6f] sm:text-[13px]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeStepsSection;
