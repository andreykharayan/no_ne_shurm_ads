import { SITES_CONFIG } from "../../entities/site-rules/config/sites";

export const Switch = (): React.JSX.Element => {


    return (
        <div>
            {
                SITES_CONFIG.map((site, index) => (
                    <div key={site.id}>
                    <span>{site.name}</span>
                    </div>                        
                ))
                
            }
        </div>
    );

}