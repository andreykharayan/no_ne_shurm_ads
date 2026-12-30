import { useState } from "react";

import { DEFAULT_CONFIG } from "../../stuff/constants";
import { ImageIcon, WindowsIcon, NewsIcon, BannerIcon } from "../../shared/ui/Icons";

import "./MailRuPage.css";


export const MailRuPage = (): React.JSX.Element => {

    const basicClass = 'w-[95%] flex justify-between items-center border-b border-slate-500/50 pt-0.5 pb-0.5';
    const iconClass = 'w-[40px] flex flex-col place-items-center text-stone-900';
    const spanClass = 'flex-1 flex items-center justify-center leading-tight font-folders text-xs text-stone-900 border-l border-slate-500/50 pl-2';

    const mailru_config = DEFAULT_CONFIG.ru_config.mailru;

    const [hideAdBanners, setHideAdBanners] = useState(mailru_config.hide_banners);
    const [hideAdWindows, setHideAdWindows] = useState(mailru_config.hide_windows);
    const [hideNews, setHideNews] = useState(mailru_config.hide_news);
    const [minimalism, setMinimalism] = useState(mailru_config.minimalism);

    
    const handleToggleBanners = (e: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = e.target.checked;
        setHideAdBanners(isChecked);
    
        chrome.storage?.local.set({ mailruHideAdBanners: isChecked });
    };

    return (
        
        <>
            <div
                className="w-[95%] border rounded-xl bg-gradient-to-b from-amber-100 via-amber-50 to-white
                           border-[#C99124]/40
                           shadow-[inset_0_3px_10px_rgba(161,98,7,0.18),inset_0_1px_2px_rgba(0,0,0,0.08)]"
            >
                <div className="block_settings flex flex-col gap-[0.3em]">
                    <div className={basicClass}>
                        <div className={iconClass}>
                            <ImageIcon className="w-20" />
                        </div>

                        <span className={spanClass}>Скрыть рекламные баннеры</span>

                        <label className="bubble_switcher">
                            <input
                                type="checkbox"
                                id="mailruHideAdBanners"
                                checked={hideAdBanners}
                                onChange={handleToggleBanners}
                            />
                            <span className="bubble_slider"></span>
                        </label>
                    </div>

                    <div className={basicClass}>
                        <div className={iconClass}>
                            <WindowsIcon className="w-20" />
                        </div>

                        <span className={spanClass}>Скрыть всплывающие окна</span>

                        <label className="bubble_switcher">
                            <input 
                                type="checkbox" 
                                id="mailruHideAdWindows"
                                checked={hideAdWindows}
                            />
                            <span className="bubble_slider"></span>
                        </label>
                    </div>

                    <div className={basicClass}>
                        <div className={iconClass}>
                            <NewsIcon className="w-20" />
                        </div>

                        <span className={spanClass}>Убрать блок с новостями</span>

                        <label className="bubble_switcher">
                            <input 
                                type="checkbox" 
                                id="mailruHideNews"
                                checked={hideNews}
                            />
                            <span className="bubble_slider"></span>
                        </label>
                    </div>

                    <div className={basicClass}>
                        <div className={iconClass}>
                            <BannerIcon className="w-20" />
                        </div>

                        <span className={spanClass}>Минимализм</span>

                        <label className="bubble_switcher">
                            <input 
                                type="checkbox" 
                                id="mailruMinimalism"
                                checked={minimalism}    
                            />
                            <span className="bubble_slider"></span>
                        </label>
                    </div>
                </div>
            </div>
        </>
        
    );
};
