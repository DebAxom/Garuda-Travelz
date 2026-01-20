import Welcome from "./welcome";
import Explore from "./explore";
import Services from "./services";
export default function(){
    return(
        <div className="flex flex-col p-1.5 mt-15 overflow-x-hidden shrink-0 grow-1">
            <Welcome/>
            <Explore/>
            <Services/>
        </div>
    );
}