import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { INTRO_LINES } from "../data/portfolioData";

export default function IntroOverlay({ onEntered }) {
  const [hidden, setHidden] = useState(false);
  const introRef = useRef(null);
  const sliderRef = useRef(null);
  const slider2Ref = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".intro .text", {
        y: "0%",
        duration: 0.9,
        stagger: 0.28,
        ease: "power3.out",
      });
    }, introRef);
    return () => ctx.revert();
  }, []);

  const handleExplore = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        onEntered?.();
      },
    });

    tl.to(btnRef.current, { duration: 0.45, opacity: 0, y: -40, ease: "power2.in" })
      .to(".intro .text", { duration: 0.55, y: "-105%", stagger: 0.06, ease: "power2.in" }, "<")
      .to(sliderRef.current, { duration: 0.95, y: "-100%", ease: "expo.inOut" }, "-=0.2")
      .to(slider2Ref.current, { duration: 0.95, y: "-100%", ease: "power2.inOut" }, "-=0.7")
      .to(introRef.current, { duration: 0.85, y: "-100%", ease: "power3.inOut" }, "-=0.7");
  };

  if (hidden) return null;

  return (
    <>
      <div ref={introRef} className="intro">
        <div className="intro-text">
          {INTRO_LINES.map((line) => (
            <h2 key={line} className="hide">
              <span className="text">{line}</span>
            </h2>
          ))}
        </div>
        <button ref={btnRef} type="button" className="intro-btn" onClick={handleExplore}>
          EXPLORE
        </button>
      </div>
      <div ref={sliderRef} className="slider" aria-hidden="true" />
      <div ref={slider2Ref} className="slider-2" aria-hidden="true" />
    </>
  );
}
