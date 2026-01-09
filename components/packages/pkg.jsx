export default function({name,desc,price,img}){
    return(
        <div className="relative bg-no-repeat bg-cover bg-center overflow-hidden rounded-3xl aspect-4/3" style={{flex:"0 0 calc(50% - 6px)",backgroundImage:`url('${img}')`, boxShadow:"rgba(17, 17, 26, 0.1) 0px 0px 16px", transition:"all 0.8s linear"}}>
            <div className="h-full w-full absolute" style={{backgroundColor:"rgba(0, 0, 0, 0.3)"}}></div>
            <div className="absolute flex flex-col w-[60%] p-6.25 bottom-0 text-white">
                <h1>{name}</h1>
                <p>{desc}</p>
                <h2>{price}</h2>
            </div>
        </div>
    );
}