import { act } from "react";
import FilterButton from "../../../components/filterButton";

function SectionFiltre() {

    const filtreBouton = [
        { id: 1, active: true, libelle: "Tous les cours" },
        { id: 2, active: false, libelle: "JavaScript" },
        { id: 3, active: false, libelle: "Développement" },
        { id: 4, active: false, libelle: "Design" },
        { id: 5, active: false, libelle: "Marketing" }
    ];

  return (
        <div className="mb-3.5 flex flex-wrap gap-[7px]" >
            {
                filtreBouton.map((carac)=>(
                    <FilterButton key={carac.id} active={carac.active}  libelle={carac.libelle} event={()=>{}}/>
                ))
            }
        </div>
  );
}

export default SectionFiltre;