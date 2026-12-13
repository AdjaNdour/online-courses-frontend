import { useState } from "react";
import { Course } from "../modules/courses/courses.interfaces";

interface SearchInputProps {
  data: Course[];
}
interface SearchInputProps {
  onSearch: (value: string) => void;
}

function SearchInput() {

  const [searchValue, setSearchValue] = useState("");

  return (
    <label className="flex h-[38px] min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-[#ebe8e8] bg-white px-3 text-[#938b8f] max-sm:h-9">
      <svg
        className="size-[15px] shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="10.8"
          cy="10.8"
          r="6.8"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="m16 16 4.2 4.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">Rechercher parmi mes cours</span>
      <input
        onChange={(e) => setSearchValue(e.target.value)}
        id="courseSearch"
        type="search"
        placeholder="Rechercher un cours..."
        className="w-full min-w-0 border-0 bg-transparent text-[11px] text-[#171518] outline-none placeholder:text-[#aaa2a5] max-sm:text-[10px]"
      />
    </label>
  );
}

export default SearchInput;