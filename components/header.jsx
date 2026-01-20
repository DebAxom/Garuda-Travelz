import Link from "next/link";

export default function(){
    return(
        <div id="header" className="flex flex-row w-screen h-17.5 justify-between p-1.25 z-10 fixed top-0" style={{boxShadow: "rgba(0, 0, 0, 0.15) 0px 5px 15px 0px", transition: 0.3, backgroundColor: "white"}}>
            <Link href="/" className="flex flex-row">
                <img src="/logo.png" className="h-12.5 w-12.5 align-middle mt-2.5 mb-1.25 ml-1.25 mr-1.25"/>
                <h2 className="inline-flex items-center text-2xl font-semibold">GarudaTravelz</h2>
            </Link>
            <Link href="/contact" className="p-2.5 mt-1 h-12 bg-[#fbb41e] inline-flex items-center rounded-2xl">CONTACT</Link>
        </div>
    );
}