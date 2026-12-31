"use client";

import { useEffect, useRef } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    let subscribedLenis: LenisRef["lenis"];

    function update(time: number) {
      // GSAP ticker passes time in seconds; Lenis expects milliseconds
      const lenis = lenisRef.current?.lenis;

      if (lenis !== subscribedLenis) {
        subscribedLenis?.off("scroll", ScrollTrigger.update);
        lenis?.on("scroll", ScrollTrigger.update);
        subscribedLenis = lenis;
      }

      lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      subscribedLenis?.off("scroll", ScrollTrigger.update);
    };
  }, []);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: false, // Driven manually by GSAP ticker above
        lerp: 0.1,
        wheelMultiplier: 0.8,
        smoothWheel: true,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}