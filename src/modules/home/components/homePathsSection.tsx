import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";

const learningPaths = [
  {
    title: "Technologie & web",
    description: "Comprendre le numérique et transformer une idée en projet.",
    category: "Technologie",
    image: "/images/home-development.jpg",
    imageAlt: "Ordinateur ouvert sur un projet de développement web",
    number: "01",
  },
  {
    title: "Apprendre ensemble",
    description: "Découvrir des idées, échanger et construire de nouvelles compétences.",
    category: "Collaboration",
    image: "/images/home-learning-card.jpg",
    imageAlt: "Des apprenants qui découvrent un sujet sur ordinateur",
    number: "02",
  },
  {
    title: "Créativité & design",
    description: "Développer son regard créatif et oser essayer.",
    category: "Créativité",
    image: "/images/home-creative.jpg",
    imageAlt: "Pinceaux et peinture dans un atelier créatif",
    number: "03",
  },
];

function HomePathsSection() {
  return (
    <section id="univers" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div className="max-w-[700px]">
            <p className="text-[9px] font-extrabold uppercase tracking-[2px] text-[#76243E]">
              Les parcours à découvrir
            </p>
            <h2 className="mt-3 font-serif text-[32px] leading-tight sm:text-[43px]">
              Quel domaine vous donnera envie d’avancer ?
            </h2>
            <p className="mt-3 max-w-[600px] text-sm leading-7 text-[#756a6f]">
              Laissez-vous inspirer par ces univers, puis retrouvez tous les
              cours disponibles dans le catalogue.
            </p>
          </div>
          <Link
            to="/catalogue"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-extrabold text-[#76243E] no-underline transition hover:gap-3"
          >
            Explorer tous les cours
            <AppIcon name="arrow-right" className="size-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.08fr_.92fr] lg:grid-rows-2">
          {learningPaths.map((path, index) => (
            <Link
              key={path.number}
              to="/catalogue"
              className={`group relative isolate flex min-h-[285px] items-end overflow-hidden rounded-[22px] bg-[#171518] text-white no-underline shadow-[0_12px_35px_-25px_rgba(33,22,27,.7)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(33,22,27,.55)] sm:min-h-[260px] ${
                index === 0
                  ? "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-[530px]"
                  : "lg:min-h-0"
              }`}
            >
              <img
                src={path.image}
                alt={path.imageAlt}
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#171518]/95 via-[#171518]/20 to-transparent" />
              <span className="absolute left-5 right-5 top-5 flex items-center justify-between">
                <span className="rounded-full border border-white/35 bg-[#171518]/30 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[1px] text-white backdrop-blur-sm">
                  {path.category}
                </span>
                <span className="grid size-9 place-items-center rounded-full border border-white/35 bg-[#171518]/25 font-serif text-xs text-white backdrop-blur-sm">
                  {path.number}
                </span>
              </span>
              <span className="flex w-full items-end justify-between gap-3 p-5 sm:p-6">
                <span>
                  <strong className={`block font-serif leading-tight ${
                    index === 0
                      ? "text-[29px] sm:text-[36px]"
                      : "text-[25px] sm:text-[29px]"
                  }`}>
                    {path.title}
                  </strong>
                  <span className="mt-2 block max-w-[330px] text-[11px] leading-5 text-white/85 sm:text-xs">
                    {path.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[1.2px] text-white/90 transition group-hover:gap-3">
                    Voir les cours
                    <AppIcon name="arrow-right" className="size-3.5" />
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/60 text-lg transition group-hover:border-[#D98DA3] group-hover:bg-[#76243E]"
                >
                  <AppIcon name="arrow-up-right" className="size-4" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomePathsSection;
