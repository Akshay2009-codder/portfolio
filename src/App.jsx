import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import PlaneCanvas from "./components/PlaneCanvas";
import IntroOverlay from "./components/IntroOverlay";
import LandingHeader from "./components/LandingHeader";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import StaircaseTimeline from "./components/StaircaseTimeline";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificationsTunnel from "./components/CertificationsTunnel";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ChatbotWidget from "./components/ChatbotWidget";
import ProjectModal from "./components/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [entered, setEntered] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [cursorGrow, setCursorGrow] = useState(false);
  const cursorRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add("transition");
    document.documentElement.setAttribute("data-theme", theme);
    const t = setTimeout(() => {
      document.documentElement.classList.remove("transition");
    }, 650);
    return () => clearTimeout(t);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.top = `${e.clientY}px`;
        cursorRef.current.style.left = `${e.clientX}px`;
      }
      const hit = e.target.closest("a, button, .project-box, .cert-card");
      setCursorGrow(Boolean(hit));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    if (!entered) return;
    const ctx = gsap.context(() => {
      gsap.from(".landing-text h1", { opacity: 0, y: 24, duration: 0.7, ease: "power3.out" });
      gsap.from(".landing-text p, .landing-badges", {
        opacity: 0,
        y: 20,
        duration: 0.75,
        stagger: 0.12,
        delay: 0.12,
        ease: "power3.out",
      });

      gsap.from(".skills-group-card", {
        scrollTrigger: { trigger: ".skills-container-grid", start: "top 85%", once: true },
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".service-item", {
        scrollTrigger: { trigger: ".service-item-container", start: "top 85%", once: true },
        y: 50,
        rotationX: -10,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".project-box", {
        scrollTrigger: { trigger: ".project-item-container", start: "top 85%", once: true },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      ScrollTrigger.refresh();
    }, contentRef);

    return () => ctx.revert();
  }, [entered]);

  return (
    <>
      <PlaneCanvas />
      <IntroOverlay onEntered={() => setEntered(true)} />
      <div
        ref={cursorRef}
        className={`cursor-effect ${cursorGrow ? "link-grow" : ""}`}
        aria-hidden="true"
      />

      <div ref={contentRef} className="content">
        <LandingHeader
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        />

        <main>
          <AboutSection />
          <SkillsSection />
          <StaircaseTimeline />
          <ServicesSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <CertificationsTunnel />
          <ContactSection />
        </main>

        <Footer />
      </div>

      <ChatbotWidget />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
