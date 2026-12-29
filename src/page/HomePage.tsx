import { useState } from "react";
import { Switch } from "../features/toggle/Switch";
import { useMailRuStore } from "../entities/mailru/MailRuTheThing";


import "./HomePage.css";

export const HomePage = (): React.JSX.Element => {

    const { mode, switchMode } = useMailRuStore();
    const isOpen: boolean = mode === "open";

    const [hideAdBanners, setHideAdBanners] = useState(false);

    const handleToggleBanners = (e: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = e.target.checked;
        setHideAdBanners(isChecked);

        chrome.storage?.local.set({ mailruHideAdBanners: isChecked });
        
    };

    return (
        <section className="w-full">
            

            <div className="relative pt-5">
                <div className="relative flex items-end">
                    
                    <div className="ml-1 h-9 w-[30%] rounded-tl-2xl rounded-tr-xs bg-[#F4B43A] px-4 flex items-center">
                        
                        <div className="w-[40px] flex flex-col place-items-center">
                            <img width={20} src="information/icon-shield.svg" alt="icon-shield" />
                        </div>

                        <span className="font-folders whitespace-nowrap text-lg text-stone-950">Ne shturm</span>

                    </div>

                    
                    <svg
                        className="-ml-2 h-10 w-8.5 text-[#F4B43A] shrink-0"
                        viewBox="0 0 20 30"
                        fill="currentColor"
                    >
                        <path d="M0 3.3 C12 0, 14 20, 32 38 L0 36 Z" />
                    </svg>

                    <div className="w-[70%] mr-1 h-1 rounded-tr-lg bg-[#F4B43A] px-4 flex items-center"></div>

                </div>
                <div className="absolute top-10 left-[40%] h-30 w-20 rounded-t-xl bg-[#2F4F4F] border border-[#C99124]/40
                        shadow-[0_-10px_25px_-3px_rgba(0,0,0,0.5),inset_0_1.5px_0_rgba(255,255,255,0.65),inset_0_-2px_4px_rgba(161,98,7,0.2)]">Общие</div>

                <div className={`font-folders text-2xl absolute top-10 left-[70%] h-30 w-20 rounded-t-xl 
                    bg-[#A855F7] cursor-pointer select-none 
                    trasition-transform duration-300 ease-out 
                    
                    ${isOpen ? `-translate-y-8` : `translate-y-0`}`}
                    
                    onClick={() => switchMode()}
                >
                    <div className="flex justify-center text-xs">RU Сайты</div>
                        
                </div>

                

                <div className="ml-1 mr-1 bg-[#F4B43A]">
                    <div className="relative flex flex-col justify-center items-center inset-x-0 inset-y-5 bottom-0 rounded-xl 
                        bg-gradient-to-b from-[#FCE181] to-[#F5C451] 
                        border border-[#C99124]/40
                        shadow-[0_-10px_25px_-3px_rgba(0,0,0,0.5),inset_0_1.5px_0_rgba(255,255,255,0.65),inset_0_-2px_4px_rgba(161,98,7,0.2)]"
                    >
                        
                        <div className="w-[90%] flex justify-center items-center pb-[1.3em]">
                            <p className="w-[95%] flex font-bold text-xl text-black">Фильтры</p>
                        </div>

                        <div className="w-[95%] border rounded-xl bg-gradient-to-b from-amber-100 via-amber-50 to-white
                            border border-[#C99124]/40
                            shadow-[inset_0_3px_10px_rgba(161,98,7,0.18),inset_0_1px_2px_rgba(0,0,0,0.08)]"
                        >
                        
                            <div className="block_settings flex flex-col gap-[0.3em]">
                                <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50 pt-0.5 pb-0.5">
                                    <div className="w-[40px] flex flex-col place-items-center">
                                        <img width={20} src="tools/icon-image.svg" alt="mailru_one" />
                                    </div>

                                    <span className="flex-1 flex items-center justify-center leading-tight font-folders text-xs text-stone-900 border-l border-slate-500/50 pl-2">
                                        Скрыть рекламные баннеры
                                    </span>

                                    <label className="bubble_switcher">
                                        <input type="checkbox" 
                                            id="mailruHideAdBanners"
                                            checked={hideAdBanners}
                                            onChange={handleToggleBanners}    
                                        />
                                        <span className="bubble_slider"></span>
                                    </label>
                                </div>

                                <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50 pt-0.5 pb-0.5">
                                    <div className="w-[40px] flex flex-col place-items-center">
                                        <img width={20} src="tools/icon-windows.svg" alt="mailru_two" />
                                    </div>

                                    <span className="flex-1 flex items-center justify-center leading-tight font-folders text-xs text-stone-900 border-l border-slate-500/50 pl-2">
                                        Скрыть всплывающие окна
                                    </span>

                                    <label className="bubble_switcher">
                                        <input type="checkbox" />
                                        <span className="bubble_slider"></span>
                                    </label>
                                </div>

                                <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50 pt-0.5 pb-0.5">
                                    <div className="w-[40px] flex flex-col place-items-center">
                                        <img width={20} src="tools/icon-news.svg" alt="mailru_three" />
                                    </div>

                                    <span className="flex-1 flex items-center justify-center leading-tight font-folders text-xs text-stone-900 border-l border-slate-500/50 pl-2">
                                        Убрать блок с новостями
                                    </span>

                                    <label className="bubble_switcher">
                                        <input type="checkbox" />
                                        <span className="bubble_slider"></span>
                                    </label>
                                </div>

                                <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50 pt-0.5 pb-0.5">
                                    <div className="w-[40px] flex flex-col place-items-center">
                                        <img width={20} src="information/icon-minimalizm.svg" alt="mailru_four" />
                                    </div>

                                    <span className="flex-1 flex items-center justify-center leading-tight font-folders text-xs text-stone-900 border-l border-slate-500/50 pl-2">
                                        Минимализм
                                    </span>

                                    <label className="bubble_switcher">
                                        <input type="checkbox" />
                                        <span className="bubble_slider"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                        

                    </div>
                </div>
            </div>
        
        </section>

    );

}

