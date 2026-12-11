import React from "react";
import { PROFILE } from "../data/portfolioData";

export default function LandingHeader({ theme, onToggleTheme }) {
  return (
    <header>
      <div className="effect-wrap" aria-hidden="true">
        <div className="effect effect-1" />
        <div className="effect effect-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} />
          ))}
        </div>
        <div className="effect effect-3" />
        <div className="effect effect-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} />
          ))}
        </div>
      </div>

      <a href="#about" className="logo" aria-label="Home">
        {PROFILE.initials}
      </a>

      <div className="inner">
        <span>i</span>
        <h1>Hello</h1>
        <p>
          Hi! I&apos;m Akshay Dhumda, an IT student and AI/ML developer. Feel free to{" "}
          <a href="#contact">connect</a>.
        </p>
      </div>

      <div className="toggle-container" title="Toggle Dark / Light Theme">
        <input
          type="checkbox"
          id="switch"
          name="theme"
          checked={theme === "light"}
          onChange={onToggleTheme}
        />
        <label className="toggle" htmlFor="switch">
          Toggle Theme
        </label>
      </div>

      <div className="landing-text">
        <h1>{PROFILE.name}</h1>
        <p>
          IT Student &amp; AI/ML Developer —{" "}
          <i>designing clearly, building reliably, and solving real problems.</i>
        </p>
        <div className="landing-badges">
          <a href="#projects" className="landing-badge landing-badge--cta">
            Projects &darr;
          </a>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noreferrer"
            className="landing-badge"
          >
            Resume PDF
          </a>
        </div>
      </div>
    </header>
  );
}
