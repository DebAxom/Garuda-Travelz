"use client";
import { forwardRef } from "react";

export default forwardRef((_, ref) => {
    return (
        <div className="slide" ref={ref}>
            <h1>Welcome to Thailand with GarudaTravelz !</h1>
            <p>
                Discover Thailand travel differently with our expert travel planners. <br />
                We specialise in creating personalized Thailand travel packages that cater to your unique interests.
            </p>
            <img src="/welcome.png" alt="Welcome" className="h-[50%] absolute bottom-0 right-0"></img>
        </div>
    );
});