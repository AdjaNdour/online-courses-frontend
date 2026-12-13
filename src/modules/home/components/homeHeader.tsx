import { Link } from "react-router-dom";
import BrandLogo from "../../../components/brandLogo";

function HomeHeader() {
  return (
    <header className="mx-auto flex max-w-[1320px] items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-10">
      <Link to="/" className="flex shrink-0 items-center gap-3 text-inherit no-underline">
        <BrandLogo />
      </Link>

      <nav
        className="hidden shrink-0 items-center gap-7 lg:flex"
        aria-label="Navigation principale"
      >
        <a href="#mission" className="text-xs font-semibold text-[#51484d] no-underline hover:text-[#76243E]">
          Notre mission
        </a>
        <a href="#univers" className="text-xs font-semibold text-[#51484d] no-underline hover:text-[#76243E]">
          Les domaines
        </a>
        <a href="#parcours" className="text-xs font-semibold text-[#51484d] no-underline hover:text-[#76243E]">
          Votre parcours
        </a>
      </nav>

      <div className="flex shrink-0 items-center gap-3">
        <Link
          to="/catalogue"
          className="hidden whitespace-nowrap text-xs font-bold text-[#51484d] no-underline transition hover:text-[#76243E] sm:block"
        >
          Les cours
        </Link>
        <Link
          to="/login"
          className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full bg-[#171518] px-5 text-xs font-bold text-white no-underline transition hover:bg-[#76243E]"
        >
          Se connecter
        </Link>
      </div>
    </header>
  );
}

export default HomeHeader;
