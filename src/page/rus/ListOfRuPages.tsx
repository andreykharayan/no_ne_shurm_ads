import { type ExtensionConfig } from "../../stuff/types";
import { DEFAULT_CONFIG } from "../../stuff/constants"
import { useRuTheThingStore } from "../../entities/rus/RuTheThing";
import { MailRuPage } from "./MailRuPage";

type RuSiteEntry = [
    keyof ExtensionConfig["ru_config"],
    ExtensionConfig["ru_config"][keyof ExtensionConfig["ru_config"]],
];

export const ListOfRuPages = ():React.JSX.Element => {

    const { mode, switchMode } = useRuTheThingStore();

    const ruEntries = Object.entries(DEFAULT_CONFIG.ru_config) as RuSiteEntry[];

    return (

        (!mode ? (
        <>
            
            {
                ruEntries.map(([siteKey, siteData]) => (
                    <button key={siteKey} 
                        type="button"
                        className="w-full flex text-xl text-black cursor-pointer select-none"
                        onClick={() => { switchMode(siteKey); console.error(mode); }}
                    >
                        <div className="h-6 w-6 flex items-center justify-center p-1 border border-black">
                            <svg
                                className="h-full w-full"
                                viewBox="0 0 64 88"
                                aria-hidden="true"
                            >
                                <path
                                d="M8 4 H56 A4 4 0 0 1 60 8 V80 L32 58 L4 80 V8 A4 4 0 0 1 8 4 Z"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="6"
                                strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        
                        <span>{siteData?.name}</span>
                    </button>
                ))
            }
        
        </>
        ) : (
            <>
                <div className="w-full flex pl-2 pb-4">

                    <button 
                        type="button"
                        className="w-3 h-3 border-t-2 border-l-2 -rotate-45 border-black"
                        onClick={() => { switchMode(null); }}
                    >
                    </button>

                </div>
            

                {mode === "mailru" && <MailRuPage />}
            
            </>
        ))

        

    )

}