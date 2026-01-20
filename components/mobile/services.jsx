import data from "@/data/services";

export default function () {
    return (
        <div className="slide-mobile" style={{height:'auto', backgroundColor: 'white', boxShadow: "rgba(62, 62, 62, 0.2) 0px 2px 8px 0px" }}>
            <h1>Services</h1>
            <div className="w-full flex flex-row flex-wrap gap-3 mt-5">
                {data.map((x, i) => (
                    <div key={i} className="flex flex-col rounded-2xl" style={{ flex: "0 0 calc(50% - 6px)", padding: "5px", boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px" }}>
                        <div className="flex flex-row">
                            <span className="inline-flex items-center text-xl">{x.icon}</span>
                            <span className="inline-flex items-center text-xl">{x.service}</span>
                        </div>
                        <span>{x.desc}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}