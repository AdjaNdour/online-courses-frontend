interface FiltreInterface {
  libelle: string;
  active: boolean;
  event: () => void;
}

function FilterButton(data: FiltreInterface) {
  return (
    <button
      type="button"
      onClick={() => data.event()}
      className={`filter-button min-h-[30px] rounded-full border px-[11px] text-[10px] font-semibold ${
        data.active
          ? "border-[#171518] bg-[#171518] text-white"
          : "border-[#ebe8e8] bg-white text-[#171518]"
      }`}
    >
      {data.libelle}
    </button>
  );
}

export default FilterButton;
