"use client";

import { useRef, useLayoutEffect, useEffect, useState, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

const AboutMe = lazy(() => import("../Day5/AboutMe"));

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

function prefetchModels() {
  fetch("/knight.gltf").catch(() => {});
  fetch("/env.gltf").catch(() => {});
}

export default function Hero() {
  const h1Ref = useRef(null);
  const imgRef = useRef(null);
  const containerRef = useRef(null);
  const [heroReady, setHeroReady] = useState(false);

  useLayoutEffect(() => {
    if (!heroReady) return;

    gsap.set([h1Ref.current, imgRef.current], {
      willChange: "transform",
    });
    gsap.set(containerRef.current, {
      position: "fixed",
      inset: 0,
      zIndex: 40,
      width: "100%",
    });

    const tl = gsap.timeline();
    const mySplit = new SplitText(".split", { type: "words" });
    const chars = mySplit.words;

    gsap.fromTo(
      imgRef.current,
      { scale: 1 },
      {
        scale: 1.5,
        ease: "none",
        duration: 9,
        repeat: -1,
        yoyoEase: true,
      }
    );

    tl.from(chars, {
      yPercent: 130,
      stagger: 0.5,
      ease: "power1.out",
    })
      .to(chars, {
        color: "#faa307",
        stagger: 0.5,
        duration: 1,
      })
      .to(containerRef.current, { yPercent: -100 });

    return () => {
      mySplit.revert();
      tl.kill();
    };
  }, [heroReady]);

  const markHeroReady = () => {
    setHeroReady((ready) => {
      if (!ready) prefetchModels();
      return true;
    });
  };

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) markHeroReady();
  }, []);

  return (
    <div className="font-[Syncopate] font-bold">
      <div className="relative">
        <div
          className="h-[100svh] w-full relative overflow-hidden bg-[#1c1510]"
          ref={containerRef}
        >
          <img
            src="p3.jpg"
            alt="Hero background"
            className="w-full h-full object-cover absolute inset-0 z-10"
            ref={imgRef}
            loading="eager"
            fetchPriority="high"
            onLoad={markHeroReady}
          />

          <div className="absolute inset-0 bg-black/30 z-10" />

          <div className="flex items-center justify-center w-full h-full z-20 relative px-4 sm:px-6 md:px-8">
            <h1
              ref={h1Ref}
              className="uppercase split text-white text-center text-[2rem] sm:text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] xl:text-[6rem] leading-tight overflow-hidden"
            >
              Assalamu
              Alaikum
            </h1>
          </div>
        </div>

        {heroReady && (
          <Suspense
            fallback={
              <div className="min-h-screen bg-black" aria-hidden="true" />
            }
          >
            <AboutMe />
          </Suspense>
        )}
      </div>
    </div>
  );
}