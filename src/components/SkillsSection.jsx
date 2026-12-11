import React from "react";
import { BrainCircuit, Code2, Layers, Server } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const ICONS = {
  code: Code2,
  brain: BrainCircuit,
  server: Server,
  layers: Layers,
};

export default function SkillsSection() {
  return (
    <section className="skills-section" id="skills-section">
      <div className="container">
        <div className="skills-heading">
          <h5>My Expertise</h5>
          <h2>Technical Skills</h2>
        </div>

        <div className="skills-container-grid">
          {SKILL_CATEGORIES.map((group) => {
            const Icon = ICONS[group.icon] || Code2;
            return (
              <div key={group.title} className="skills-group-card">
                <div className="skills-group-header">
                  <Icon size={24} />
                  <h3>{group.title}</h3>
                </div>
                <div className="skills-items-list">
                  {group.items.map((item) => (
                    <div key={item} className="skill-item">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
