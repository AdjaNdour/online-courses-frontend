function SectionBas(){
 return (
        <section className="mt-[30px] grid grid-cols-[minmax(0,1.55fr)_minmax(260px,.85fr)] gap-[15px] max-lg:grid-cols-1" id="planning">
            <div className="min-w-0 rounded-[15px] border border-[#ebe8e8] bg-white p-[18px]">
              <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[13px] font-extrabold">À venir dans votre parcours</h2><a href="#planning" className="text-[9px] font-bold text-[#76243E] hover:underline">Voir le planning</a></div>
              <div>
                <article className="grid grid-cols-[39px_minmax(0,1fr)_auto] items-center gap-[11px] border-b border-[#f0eded] py-3 last:border-0 last:pb-0 max-sm:grid-cols-[37px_minmax(0,1fr)]">
                  <span className="grid h-[42px] w-[38px] content-center justify-items-center gap-0.5 rounded-[10px] border border-[#F1D5DD] bg-[#FCE8EF] text-[#76243E]"><strong className="text-sm leading-none">26</strong><span className="text-[8px] font-bold uppercase">Nov.</span></span>
                  <span className="min-w-0"><strong className="block truncate text-[10px]">Les principes d’une identité visuelle forte</strong><span className="mt-1 block truncate text-[9px] text-[#827c80]">Maîtriser le design graphique · Leçon 13</span></span><span className="text-[9px] text-[#777075] max-sm:col-start-2 max-sm:-mt-2">20 min</span>
                </article>
                <article className="grid grid-cols-[39px_minmax(0,1fr)_auto] items-center gap-[11px] border-b border-[#f0eded] py-3 last:border-0 last:pb-0 max-sm:grid-cols-[37px_minmax(0,1fr)]">
                  <span className="grid h-[42px] w-[38px] content-center justify-items-center gap-0.5 rounded-[10px] border border-[#F1D5DD] bg-[#FFF8FA] text-[#A95770]"><strong className="text-sm leading-none">27</strong><span className="text-[8px] font-bold uppercase">Nov.</span></span>
                  <span className="min-w-0"><strong className="block truncate text-[10px]">Fonctions et objets en JavaScript</strong><span className="mt-1 block truncate text-[9px] text-[#827c80]">JavaScript moderne · Leçon 11</span></span><span className="text-[9px] text-[#777075] max-sm:col-start-2 max-sm:-mt-2">35 min</span>
                </article>
                <article className="grid grid-cols-[39px_minmax(0,1fr)_auto] items-center gap-[11px] border-b border-[#f0eded] py-3 last:border-0 last:pb-0 max-sm:grid-cols-[37px_minmax(0,1fr)]">
                  <span className="grid h-[42px] w-[38px] content-center justify-items-center gap-0.5 rounded-[10px] border border-[#F1D5DD] bg-[#FCE8EF] text-[#76243E]"><strong className="text-sm leading-none">29</strong><span className="text-[8px] font-bold uppercase">Nov.</span></span>
                  <span className="min-w-0"><strong className="block truncate text-[10px]">Construire un calendrier éditorial</strong><span className="mt-1 block truncate text-[9px] text-[#827c80]">Stratégie de contenu · Leçon 5</span></span><span className="text-[9px] text-[#777075] max-sm:col-start-2 max-sm:-mt-2">25 min</span>
                </article>
              </div>
            </div>

            <aside className="min-w-0 rounded-[15px] border border-[#ebe8e8] bg-white p-[18px]">
              <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[13px] font-extrabold">Votre objectif du mois</h2><span className="grid size-[38px] place-items-center rounded-xl border border-[#D98DA3]/40 bg-white text-[11px] font-extrabold text-[#76243E]">70%</span></div>
              <div className="rounded-xl bg-[#FCE8EF] p-[15px]">
                <p className="text-[9px] text-[#827c80]">Objectif de novembre</p><strong className="mt-1 block text-[15px]">10 heures de cours</strong>
                <div className="my-4 h-1.5 rounded-full bg-[#eadde1]"  ><span className="block h-full w-[70%] rounded-full bg-[#76243E]"></span></div>
                <p className="text-[9px] leading-relaxed text-[#726a6e]">7 heures effectuées · Plus que 3 heures pour atteindre votre objectif !</p>
                <blockquote className="mt-3.5 border-t border-[#eae4e5] pt-3 text-[11px] italic leading-relaxed text-[#746b70]">« La meilleure façon d’apprendre, c’est de commencer. »</blockquote>
              </div>
            </aside>
        </section>
    )
}

export default SectionBas;