import Pkg from "./pkg";

const data = [
    {
        name: "Historical Heritage",
        img: '/ayuthya.jpg',
        desc: "Explore Ayutthya, Bangkok",
        price: "$500"
    },
    {
        name: "Honeymoon",
        img: '/phuket.jpg',
        desc: "Explore Phuket, Pattaya, Krabi",
        price: "$700"
    },
    {
        name: "Temple Tour",
        img: '/thai-ganesh.jpeg',
        desc: "Explore Bangkok, Chachoengsao",
        price: "$500"
    },
    {
        name: "Bangkok",
        img: '/bangkok.webp',
        desc: "Explore Bangkok, Chiang Mai",
        price: "$300"
    }
];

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