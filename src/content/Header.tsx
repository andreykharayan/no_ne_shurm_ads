import { useWorldAndRuStore } from "../entities/general/WorldAndRuTheThing";
import { ShieldIcon } from "../shared/ui/Icons";

export const Header = (): React.JSX.Element => {
  const { mode, switchMode } = useWorldAndRuStore();
  const isOpen = mode === "rus";

  const baseTabClass =
    "font-folders absolute top-10 h-28 w-20 rounded-t-xl cursor-pointer select-none " +
    "shadow-[0_-10px_25px_-3px_rgba(0,0,0,0.5),inset_0_1.5px_0_rgba(255,255,255,0.5)] " +
    "transition-transform duration-300 ease-out flex justify-center pt-1.5 text-xs";

  return (
    <>
      <div className="relative flex items-end">
        <div className="ml-1 h-9 w-[30%] rounded-tl-2xl rounded-tr-xs bg-[#F4B43A] px-3 flex items-center gap-1.5">
          <ShieldIcon className="w-5 h-5 text-stone-950 shrink-0" />
          <span className="font-folders whitespace-nowrap text-lg text-stone-950">
            Ne shturm
          </span>
        </div>

        <svg
          className="-ml-2 h-10 w-8.5 text-[#F4B43A] shrink-0"
          viewBox="0 0 20 30"
          fill="currentColor"
        >
          <path d="M0 3.3 C12 0, 14 20, 32 38 L0 36 Z" />
        </svg>

        <div className="w-[70%] mr-1 h-1 rounded-tr-lg bg-[#F4B43A]" />
      </div>

      <button
        type="button"
        onClick={() => isOpen && switchMode()}
        className={`${baseTabClass} left-[40%] bg-[#2F4F4F] text-slate-100 border border-[#C99124]/40 ${
          !isOpen ? "-translate-y-6" : "translate-y-0"
        }`}
      >
        Общие
      </button>

      <button
        type="button"
        onClick={() => !isOpen && switchMode()}
        className={`${baseTabClass} left-[70%] bg-[#A855F7] text-white ${
          isOpen ? "-translate-y-6" : "translate-y-0"
        }`}
      >
        RU Сайты
      </button>
    </>
  );
};
