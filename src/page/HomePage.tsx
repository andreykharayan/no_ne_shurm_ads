import { useEffect, useState } from "react";
import { Switch } from "../features/toggle/Switch";
import { useMailRuStore } from "../entities/mailru/MailRuTheThing";


import "./HomePage.css";

export const HomePage = (): React.JSX.Element => {

    const { mode, switchMode } = useMailRuStore();
    const isOpen: boolean = mode === "open";

    const [hideAdBanners, setHideAdBanners] = useState(false);

    useEffect(() => {

        chrome.storage?.local.get(['mailruHideAdBanners'], (res) => {
            setHideAdBanners(Boolean(res.mailruHideAdBanners));
        });

    }, []);

    const handleToggleBanners = (e: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = e.target.checked;
        setHideAdBanners(isChecked);

        chrome.storage?.local.set({ mailruHideAdBanners: isChecked });
        
    };

    return (
        <section className="w-full">
            

            <div className="relative pt-5">
                <div className="absolute top-0 left-0 h-30 w-32 rounded-t-xl bg-[#E5A93B]"></div>

                <div className={`font-folders text-2xl absolute top-0 left-[15%] h-30 w-32 rounded-t-xl 
                    bg-[#005FF9] cursor-pointer select-none 
                    trasition-transform duration-300 ease-out 
                    
                    ${isOpen ? `-translate-y-10` : `translate-y-0`}`}
                    
                    onClick={() => switchMode()}
                >
                    <div className="flex justify-center text-"><img src="icon-mailru.svg" alt="icon-mailru"/> mail.ru</div>
                        
                </div>

                <div className="absolute top-0 left-[30%] h-30 w-32 rounded-t-xl bg-[#E5A93B]"></div>

                <div className="">
                    <div className="relative flex flex-col justify-center inset-x-0 inset-y-5 bottom-0 rounded-xl bg-gradient-to-b from-[#FCE181] to-[#F5C451] shadow-sm ring-1 ring-inset ring-white/40">
                        
                        <div className="flex justify-center items-center border border-green-500 pb-[1.3em]">
                            <p className="w-[98%] flex font-bold text-xl text-black">Фильтры</p>
                        </div>
                        
                        <div className="block_settings flex flex-col place-items-center h-[20em] gap-[1.5em] border border-red-500 bg-gradient-to-b from-amber-100 via-amber-50 to-white">
                            <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50">
                                <img width={40} src="icon-yandex.svg" alt="mailru_one" />

                                <span className="flex-1 flex items-center justify-center font-folders text-stone-900 border-l border-slate-500/50 pl-2">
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

                            <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50">
                                <img width={40} src="icon-yandex.svg" alt="mailru_two" />

                                <span className="flex-1 flex items-center justify-center font-folders text-stone-900 border-l border-slate-500/50 pl-2">
                                Скрыть всплывающие окна
                                </span>

                                <label className="bubble_switcher">
                                <input type="checkbox" />
                                <span className="bubble_slider"></span>
                                </label>
                            </div>

                            <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50">
                                <img width={40} src="icon-yandex.svg" alt="mailru_three" />

                                <span className="flex-1 flex items-center justify-center font-folders text-stone-900 border-l border-slate-500/50 pl-2">
                                Убрать блок с новостями
                                </span>

                                <label className="bubble_switcher">
                                <input type="checkbox" />
                                <span className="bubble_slider"></span>
                                </label>
                            </div>

                            <div className="w-[95%] flex justify-between items-center border-b border-slate-500/50">
                                <img width={40} src="icon-yandex.svg" alt="mailru_four" />

                                <span className="flex-1 flex items-center justify-center font-folders text-stone-900 border-l border-slate-500/50 pl-2">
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
        
        </section>

    );

}

