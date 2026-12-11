import React from "react";
import { Cpu, Eye, GitBranch } from "lucide-react";
import { SERVICES } from "../data/portfolioData";

const ICONS = {
  "git-branch": GitBranch,
  eye: Eye,
  cpu: Cpu,
};

export default function ServicesSection() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-heading">
          <h2>What I Do</h2>
        </div>

        <div className="service-item-container">
          {SERVICES.map((srv) => {
            const Icon = ICONS[srv.icon] || Cpu;
            return (
              <div key={srv.title} className="service-item">
                <Icon size={48} />
                <h5>{srv.title}</h5>
                <p>{srv.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
