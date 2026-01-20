import Pkg from "./pkg";
import data from "@/data/packages";

export default function () {
    return (
        <div className="flex flex-col w-full mt-2.5">
            <h1 className="text-center text-3xl font-semibold uppercase">Explore Our Packages</h1>
            <div className="flex flex-row flex-wrap w-full p-2.5 gap-3">
                {data.map((x,key)=>(
                    <Pkg key={key} name={x.name} desc={x.desc} img={x.img} price={x.price}/>
                ))}
            </div>
        </div>
    );
}