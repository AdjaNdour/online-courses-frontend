import { Link } from "react-router-dom";
import BrandLogo from "./brandLogo";

function PageFooter() {
  return (
    <footer className="mt-12 border-t-2 border-[#14532D] bg-[#171518] text-white">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-9 sm:px-8 md:grid-cols-[1.4fr_.8fr_.8fr] md:gap-12 lg:px-10 lg:py-11">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-inherit no-underline"
          >
            <BrandLogo tone="dark" />
          </Link>
          <p className="mt-3 max-w-sm text-xs leading-5 text-[#b5adb2]">
            Découvrez des formations, apprenez à votre rythme et développez vos
            compétences un cours à la fois.
          </p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <h2 className="text-[10px] font-extrabold uppercase tracking-[1.4px] text-white">
            Navigation
          </h2>
          <ul className="mt-3 space-y-2.5 text-xs">
            <li>
              <Link
                to="/"
                className="text-[#d2cbd0] no-underline transition hover:text-[#a8d5b5]"
              >
                Accueil
              </Link>
            </li>
            <li>
              <Link
                to="/catalogue"
                className="text-[#d2cbd0] no-underline transition hover:text-[#a8d5b5]"
              >
                Catalogue des cours
              </Link>
            </li>
            <li>
              <Link
                to="/login"
                className="text-[#d2cbd0] no-underline transition hover:text-[#a8d5b5]"
              >
                Se connecter
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-[10px] font-extrabold uppercase tracking-[1.4px] text-white">
            Notre approche
          </h2>
          <p className="mt-3 text-xs leading-5 text-[#b5adb2]">
            Un espace pour explorer de nouveaux sujets, suivre votre parcours
            et continuer à progresser simplement.
          </p>
        </div>
      </div>

      <div className="border-t border-[#30272c]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-4 text-[10px] text-[#b5adb2] sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} Online Courses. Tous droits réservés.</p>
          <p>
            Photo d’accueil par{" "}
            <a
              href="https://unsplash.com/@wocintechchat"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#a8d5b5] hover:text-white hover:underline"
            >
              WOCinTech
            </a>
            {" · "}
            <a
              href="https://unsplash.com/license"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#a8d5b5] hover:text-white hover:underline"
            >
              Licence Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default PageFooter;
