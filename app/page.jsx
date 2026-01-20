"use client";

import { useEffect, useState } from "react";
import Packages from "@/components/packages/main";
import Mobile from "@/components/mobile/main";

export default function(){
  const [SliderComp, setSliderComp] = useState(null);
  const [isDesktop, setIsDesktop] = useState(null);

  useEffect(() => {
    const desktop = window.innerWidth >= 768;
    setIsDesktop(desktop);

    if (desktop) {
      import("@/components/slider/main").then((mod) => {
        setSliderComp(() => mod.default);
      });
    }
  }, []);

  if (isDesktop === null) return null;

  return (
    <>
      {isDesktop ? (SliderComp ? <SliderComp /> : null) : <Mobile />}
      <Packages />
    </>
  );
}