"use client";
import { forwardRef } from "react";

export default forwardRef((_, ref) => {
    return (
        <div className="slide" ref={ref} style={{backgroundColor: "#0099ff"}}>
            <h1>Explore Thailand like never before !</h1>
            <p>
                Welcome to GarudaTravelz, your gateway to remarkable adventures in Thailand. We are dedicated to curating
                extraordinary experiences for Special Interest Groups, corporate travelers, and solo travelers.
            </p>
            <img src="/explore.png" alt="Explore" className="h-[50%] absolute bottom-0 right-0"></img>
        </div>
    );
});