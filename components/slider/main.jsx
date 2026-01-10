"use client";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useLayoutEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

import Welcome from './welcome';
import Explore from './explore';
import Services from './services';

export default function () {

    const sliderRef = useRef(null);
    const slidesRef = useRef([]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const slides = slidesRef.current;

            gsap.to(slides, {
                xPercent: -100 * (slides.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: sliderRef.current,
                    pin: true,
                    scrub: 1,
                },
            });
            
        }, sliderRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sliderRef} className="flex flex-row h-screen w-screen flex-nowrap">
            <Welcome ref={(el) => (slidesRef.current[0] = el)}></Welcome>
            <Explore ref={(el) => (slidesRef.current[1] = el)}></Explore>
            <Services ref={(el) => (slidesRef.current[2] = el)}></Services>
        </section>
    );
}