
import { Header } from "../content/Header";
import { DEFAULT_CONFIG } from "../stuff/constants";

import { ListOfRuPages } from "./rus/ListOfRuPages";

import { MailRuPage } from "./rus/MailRuPage";

import { useWorldAndRuStore } from "../entities/general/WorldAndRuTheThing";

import "./HomePage.css";

export const HomePage = (): React.JSX.Element => {

    const { mode } = useWorldAndRuStore();
    const isOpen = mode === "rus";

    return (
        <section className="w-full">
            
            <div className="relative pt-5">
                
                <Header />

                <div className="ml-1 mr-1 bg-[#F4B43A]">
                    <div className="relative flex flex-col justify-center items-center inset-x-0 inset-y-5 bottom-0 rounded-xl 
                        bg-gradient-to-b from-[#FCE181] to-[#F5C451] 
                        border border-[#C99124]/40
                        shadow-[0_-10px_25px_-3px_rgba(0,0,0,0.5),inset_0_1.5px_0_rgba(255,255,255,0.65),inset_0_-2px_4px_rgba(161,98,7,0.2)]"
                    >
                        
                        <div className="w-[90%] flex justify-center items-center pb-[1.3em]">
                            <p className="w-[95%] flex font-bold text-xl text-black">Фильтры</p>
                        </div>

                        {isOpen ? 
                            <ListOfRuPages />
                        : ''}
                        

                    </div>
                </div>
            </div>
        
        </section>

    );

}

