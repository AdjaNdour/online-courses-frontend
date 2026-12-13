import { ReactNode } from "react";

interface CardboardProps {
  children: ReactNode;
}
function Cardboard({children}: CardboardProps ){
    return(
        <article className="flex min-h-[91px] items-center gap-[13px] rounded-[14px] border border-[#ebe8e8] bg-white p-4 max-sm:min-h-[77px] max-sm:gap-2 max-sm:p-2.5">
            <span className="grid size-[39px] shrink-0 place-items-center rounded-xl bg-[#FCE8EF] text-[#76243E] max-sm:size-8">
                {children}
            </span><span><strong className="block text-xl font-extrabold tracking-tight max-sm:text-[17px]">04</strong><span className="mt-1 block text-[10px] text-[#827c80] max-sm:text-[9px]">Certificats obtenus</span></span>
        </article>
    )
}
export default Cardboard;