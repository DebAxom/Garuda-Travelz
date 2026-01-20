"use client";
import { forwardRef } from "react";
import data from "@/data/services";

export default forwardRef((_, ref) => {
    return (
        <div className="slide" ref={ref}>
            <h1>Services</h1>
            <div className="w-full flex flex-row flex-wrap gap-3 mt-5">
                {data.map((x, i) => (
                    <div key={i} className="flex flex-col" style={{flex:"0 0 calc(50% - 6px)", padding:"5px", boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px"}}>
                        <div className="flex flex-row">
                            <span className="inline-flex items-center text-2xl">{x.icon}</span>
                            <span className="inline-flex items-center text-2xl">{x.service}</span>
                        </div>
                        <span>{x.desc}</span>
                    </div>
                ))}
            </div>
        </div>
    );
});