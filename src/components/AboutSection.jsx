import React from "react";
import { PROFILE } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-visual-wrap">
          <div className="about-code-card" aria-label="Developer profile code snippet">
            <div className="code-card-header">
              <div className="code-dots">
                <span style={{ background: "#ff5f56" }} />
                <span style={{ background: "#ffbd2e" }} />
                <span style={{ background: "#27c93f" }} />
              </div>
              <span className="code-filename">akshay_dhumda.py</span>
            </div>

            <pre className="code-card-body">
              <code>
                <span className="tok-cm"># Applied ML &amp; Full-Stack Engineer</span>
                {"\n"}
                <span className="tok-kw">class</span>{" "}
                <span className="tok-cls">Developer</span>:
                {"\n  "}
                <span className="tok-prop">name</span> ={" "}
                <span className="tok-str">&quot;{PROFILE.name}&quot;</span>
                {"\n  "}
                <span className="tok-prop">status</span> ={" "}
                <span className="tok-str">&quot;Diploma IT Student&quot;</span>
                {"\n  "}
                <span className="tok-prop">college</span> ={" "}
                <span className="tok-str">&quot;Govt. Polytechnic, Palanpur&quot;</span>
                {"\n  "}
                <span className="tok-prop">focus</span> = [
                {"\n    "}
                <span className="tok-str">&quot;Machine Learning&quot;</span>,
                {"\n    "}
                <span className="tok-str">&quot;Computer Vision&quot;</span>,
                {"\n    "}
                <span className="tok-str">&quot;3D Web Simulation&quot;</span>,
                {"\n    "}
                <span className="tok-str">&quot;IoT &amp; Backend APIs&quot;</span>,
                {"\n  "}]
                {"\n  "}
                <span className="tok-prop">recognition</span> ={" "}
                <span className="tok-str">&quot;1st Rank · SSIP IT&quot;</span>
              </code>
            </pre>
          </div>
        </div>

        <div className="about-content">
          <div className="about-heading">
            <h2>About Me</h2>
          </div>
          <p>
            I&apos;m <strong>{PROFILE.name}</strong>, a Diploma Information Technology student at <strong>{PROFILE.college}</strong> (2024 – 2027) and an aspiring AI/ML Developer.
            <br />
            <br />
            I enjoy building practical software across machine learning, computer vision, 3D web simulation, and IoT—including <strong>ThreatWatch</strong>, <strong>Virtual Circuit Builder</strong>, <strong>BlackVault</strong>, <strong>FaceIQ</strong>, and <strong>Living Plant</strong>.
            <br />
            <br />
            I secured <strong>1st Rank in the IT Category</strong> at SSIP &ldquo;New Palanpur for New India 3.0&rdquo; and completed the <strong>GTU–IBM SkillsBuild AI Training Program</strong>, focusing on clean code and real-world projects.
          </p>

          <div className="about-cta">
            <a href="#contact" className="skills-cta">
              Collaborate
            </a>
            <span>—</span>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
              className="exp-cta"
            >
              Download Resume PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
