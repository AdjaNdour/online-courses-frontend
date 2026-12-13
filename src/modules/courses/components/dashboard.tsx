import Cardboard from "./cardboard";

function Dashboard() {
    const childrens = [
        { id: 1, children: ( <svg width="19" height="19" viewBox="0 0 24 24" fill="none"> <circle cx="12" cy="8" r="5" stroke="currentColor" strokeWidth="1.7" /> <path d="m8.5 12-.8 8 4.3-2.7 4.3 2.7-.8-8" stroke="currentColor" strokeWidth="1.7" /> </svg>) },
        { id: 2, children: ( <svg width="19" height="19" viewBox="0 0 24 24" fill="none"> <path d="M5 12.5 9.2 17 19 7" stroke="currentColor" strokeWidth="2" /> <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /> </svg>) },
        { id: 3, children: ( <svg width="19" height="19" viewBox="0 0 24 24" fill="none"> <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" /> <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.7" /> </svg>) },
        { id: 4, children: ( <svg width="19" height="19" viewBox="0 0 24 24" fill="none"> <circle cx="12" cy="8" r="5" stroke="currentColor" strokeWidth="1.7" /> <path d="m8.5 12-.8 8 4.3-2.7 4.3 2.7-.8-8" stroke="currentColor" strokeWidth="1.7" /> </svg>) }
    ];
  return (
    <section className="mb-[29px] grid grid-cols-4 gap-[13px] max-lg:grid-cols-2 max-sm:mb-6 max-sm:gap-2" aria-label="Résumé de votre apprentissage" >
        { childrens.map((element)=>(
                <Cardboard key={element.id}>
                    {element.children}
                </Cardboard>
            ))
        }
    </section>
  );
}

export default Dashboard;
