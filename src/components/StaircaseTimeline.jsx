import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STAIRCASE_MILESTONES } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const STAIR_PATH =
  "M 50 450 L 100 450 Q 125 330 150 370 L 200 370 Q 225 250 250 290 L 300 290 Q 325 170 350 210 L 400 210 Q 425 90 450 130 L 500 130 Q 525 10 550 50 L 600 50";

export default function StaircaseTimeline() {
  const sectionRef = useRef(null);
  const activePathRef = useRef(null);
  const ballRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const activePath = activePathRef.current;
    const ball = ballRef.current;
    const section = sectionRef.current;
    if (!activePath || !ball || !section) return;

    const totalLength = activePath.getTotalLength();
    gsap.set(activePath, {
      strokeDasharray: totalLength,
      strokeDashoffset: totalLength,
    });

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=2000",
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        activePath.style.strokeDashoffset = totalLength * (1 - progress);
        const pt = activePath.getPointAtLength(progress * totalLength);
        ball.setAttribute("cx", pt.x);
        ball.setAttribute("cy", pt.y);

        const idx = Math.min(
          STAIRCASE_MILESTONES.length - 1,
          Math.floor(progress * STAIRCASE_MILESTONES.length)
        );
        setActiveIndex(idx);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const handleStepClick = (idx) => {
    setActiveIndex(idx);
    const activePath = activePathRef.current;
    const ball = ballRef.current;
    if (!activePath || !ball) return;
    const totalLength = activePath.getTotalLength();
    const progress = (idx + 0.5) / STAIRCASE_MILESTONES.length;
    activePath.style.strokeDashoffset = totalLength * (1 - progress);
    const pt = activePath.getPointAtLength(progress * totalLength);
    ball.setAttribute("cx", pt.x);
    ball.setAttribute("cy", pt.y);
  };

  return (
    <section ref={sectionRef} className="timeline-staircase" id="timeline-staircase">
      <div className="container">
        <div className="staircase-title">
          <h5>Academic &amp; Innovation Journey</h5>
          <h2>Education, Awards &amp; Milestones</h2>
        </div>

        <div className="staircase-layout">
          <div className="staircase-left">
            <div className="svg-wrapper">
              <svg viewBox="0 0 650 500" id="stair-svg">
                <g className="stair-steps-group">
                  {[
                    { x: 50, y: 450, h: 50 },
                    { x: 150, y: 370, h: 130 },
                    { x: 250, y: 290, h: 210 },
                    { x: 350, y: 210, h: 290 },
                    { x: 450, y: 130, h: 370 },
                    { x: 550, y: 50, h: 450 },
                  ].map((s, idx) => (
                    <rect
                      key={s.x}
                      className={`stair-step-rect ${activeIndex === idx ? "active" : ""}`}
                      x={s.x}
                      y={s.y}
                      width="50"
                      height={s.h}
                      rx="6"
                      onClick={() => handleStepClick(idx)}
                    />
                  ))}
                </g>

                <path
                  id="stair-bg"
                  d={STAIR_PATH}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  ref={activePathRef}
                  id="stair-active"
                  d={STAIR_PATH}
                  fill="none"
                  stroke="var(--mainColor)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle ref={ballRef} id="stair-ball" cx="50" cy="450" r="10" fill="var(--mainColor)" />
              </svg>
            </div>
          </div>

          <div className="staircase-right">
            <div className="cards-container">
              {STAIRCASE_MILESTONES.map((item, idx) => (
                <div
                  key={item.title}
                  className={`stair-card ${activeIndex === idx ? "active" : ""}`}
                >
                  <span className="card-year">{item.year}</span>
                  <span className={`card-tag ${item.tagClass}`}>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.subtitle}</h4>
                  <p className="card-sub">{item.meta}</p>
                  <ul>
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="stair-step-pills">
              {STAIRCASE_MILESTONES.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  className={`stair-step-pill ${activeIndex === idx ? "active" : ""}`}
                  onClick={() => handleStepClick(idx)}
                >
                  0{idx + 1}. {item.tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
