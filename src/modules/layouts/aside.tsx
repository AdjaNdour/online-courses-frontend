import { Link, NavLink } from "react-router-dom";
import BrandLogo from "../../components/brandLogo";
import { UserConnect } from "../auth/auth.interfaces";

function Aside( user : UserConnect){

    return (
            <aside
                className="fixed inset-y-0 left-0 z-10 flex w-[248px] flex-col bg-[#171518] px-5 py-7 text-[#f8f5f6] max-md:w-[72px] max-md:items-center max-md:px-2.5 max-sm:inset-x-0 max-sm:bottom-0 max-sm:top-auto max-sm:h-16 max-sm:w-full max-sm:flex-row max-sm:justify-center max-sm:border-t max-sm:border-[#302b30] max-sm:px-2.5 max-sm:py-2"
                aria-label="Navigation principale"
            >
                <Link
                to="/"
                className="flex items-center gap-3 px-2 text-inherit no-underline max-md:px-0 max-sm:hidden"
                aria-label="Accueil, Let's Work"
                >
                <BrandLogo compact tone="dark" />
                </Link>

                <p className="mb-3 mt-10 px-2 text-[9px] font-bold uppercase tracking-[1.7px] text-[#817a80] max-md:hidden">
                {user.role === "teacher"
                    ? "Espace professeur"
                    : user.role === "admin"
                      ? "Administration"
                      : "Espace apprenant"}
                </p>
                <nav className="grid gap-1 max-md:mt-8 max-md:w-full max-md:justify-items-center max-md:gap-2 max-sm:mt-0 max-sm:flex max-sm:w-full max-sm:justify-around">
                <NavLink to="/dashboard" className={({ isActive }) => `group flex min-h-[45px] items-center gap-3 rounded-[11px] px-3 no-underline transition max-md:size-[45px] max-md:justify-center max-md:px-0 max-sm:size-[43px] ${isActive ? "border border-[#D98DA3]/30 bg-[#76243E]/60 text-white" : "text-[#b6afb4] hover:bg-white/5 hover:text-white"}`} aria-label="Tableau de bord" title="Tableau de bord">
                    <svg className="size-[19px] shrink-0 text-[#918a90] group-hover:text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3.5 10 8.5-7 8.5 7v9.5a1 1 0 0 1-1 1h-5.2v-6h-4.6v6H4.5a1 1 0 0 1-1-1V10Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                    <span className="flex-1 text-xs font-semibold max-md:hidden">Tableau de bord</span>
                </NavLink>
                <NavLink to="/courses" className={({ isActive }) => `group flex min-h-[45px] items-center gap-3 rounded-[11px] px-3 no-underline transition max-md:size-[45px] max-md:justify-center max-md:px-0 max-sm:size-[43px] ${isActive ? "border border-[#D98DA3]/30 bg-[#76243E]/60 text-white" : "text-[#b6afb4] hover:bg-white/5 hover:text-white"}`} aria-label="Mes cours" title="Mes cours">
                    <svg className="size-[19px] shrink-0 text-[#E8A6B7]" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12ZM4 16.5A2.5 2.5 0 0 1 6.5 14H20M8 7h8M8 10h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span className="flex-1 text-xs font-semibold max-md:hidden">Mes cours</span>
                </NavLink>
                <NavLink to="/catalogue" className={({ isActive }) => `group flex min-h-[45px] items-center gap-3 rounded-[11px] px-3 no-underline transition max-md:size-[45px] max-md:justify-center max-md:px-0 max-sm:size-[43px] ${isActive ? "border border-[#D98DA3]/30 bg-[#76243E]/60 text-white" : "text-[#b6afb4] hover:bg-white/5 hover:text-white"}`} aria-label="Catalogue des cours" title="Catalogue des cours">
                    <svg className="size-[19px] shrink-0 text-[#918a90]" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" /><path d="m16 16 4.2 4.2M10.8 7.5v6.6M7.5 10.8h6.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                    <span className="flex-1 text-xs font-semibold max-md:hidden">Catalogue des cours</span>
                </NavLink>
                <NavLink to="/lives" className={({ isActive }) => `group flex min-h-[45px] items-center gap-3 rounded-[11px] px-3 no-underline transition max-md:size-[45px] max-md:justify-center max-md:px-0 max-sm:size-[43px] ${isActive ? "border border-[#D98DA3]/30 bg-[#76243E]/60 text-white" : "text-[#b6afb4] hover:bg-white/5 hover:text-white"}`} aria-label="Lives en direct" title="Lives en direct">
                    <svg className="size-[19px] shrink-0 text-[#E8A6B7]" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="6" width="13.5" height="12" rx="2.2" stroke="currentColor" strokeWidth="1.7" /><path d="m16 10 5.5-3v10L16 14" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                    <span className="flex-1 text-xs font-semibold max-md:hidden">Lives en direct</span>
                    <span className="size-2 rounded-full bg-[#f04761] max-md:hidden" aria-hidden="true" />
                </NavLink>
                {user.role === "teacher" && (
                    <NavLink to="/teacher/courses" className={({ isActive }) => `group flex min-h-[45px] items-center gap-3 rounded-[11px] px-3 no-underline transition max-md:size-[45px] max-md:justify-center max-md:px-0 ${isActive ? "border border-[#D98DA3]/30 bg-[#76243E]/60 text-white" : "text-[#b6afb4] hover:bg-white/5 hover:text-white"}`} aria-label="Gérer mes cours" title="Gérer mes cours">
                        <svg className="size-[19px] shrink-0 text-[#918a90] group-hover:text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                        <span className="flex-1 text-xs font-semibold max-md:hidden">Gérer mes cours</span>
                    </NavLink>
                )}
                </nav>

                <div className="flex-1 max-md:hidden"></div>
               
                <div className="flex items-center gap-2.5 border-t border-white/10 pt-3.5 max-md:justify-center max-md:border-0 max-md:p-0 max-sm:hidden">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#FCE8EF] text-[11px] font-extrabold text-[#76243E]" aria-hidden="true">AM</span>
                <span className="min-w-0 flex-1 max-md:hidden">
                    <strong className="block truncate text-[11px]">{user.email}</strong>
                    <span className="mt-1 block truncate text-[9px] text-[#9b9499]">Compte {user.role}</span>
                </span>
                <svg className="size-[15px] max-md:hidden" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 18 6-6-6-6" stroke="#928a90" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
            </aside>
    )
}

export default Aside;