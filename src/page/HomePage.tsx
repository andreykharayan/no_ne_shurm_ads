import { Switch } from "../features/toggle/Switch";
import "./HomePage.css";

export const HomePage = (): React.JSX.Element => {



    return (
        <section className="w-full">
            

            <div className="relative pt-5">
            <div className="absolute top-0 left-0 h-8 w-32 rounded-t-xl bg-[#E5A93B]"></div>
            <div className="absolute top-0 left-[15%] h-8 w-32 rounded-t-xl bg-[#005FF9]"></div>
            <div className="absolute top-0 left-[30%] h-8 w-32 rounded-t-xl bg-[#E5A93B]"></div>
            <div className="relative flex justify-center inset-x-0 bottom-0 rounded-xl bg-gradient-to-b from-[#FCE181] to-[#F5C451] shadow-sm ring-1 ring-inset ring-white/40">
                <div className="block_settings flex flex-col w-[95%] h-[20em]">

                    <div className="flex border border-slate-800/60">
                        <span className="">
                            Скрыть рекламу
                            
                        </span>
                        <label className="bubble_switcher">
                            <input type="checkbox" />
                            <span className="bubble_slider"></span>
                        </label>
                    </div>

                    <div>
                        <span className="">...continue</span>
                    </div>

                </div>
                

            </div>
            </div>
        
        </section>

    );

}

