import React, { useEffect } from "react";
import { CheckCircle2, Download, ExternalLink, Github, X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="pub-modal active" onClick={onClose} role="dialog" aria-modal="true">
      <div className="pub-modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pub-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <span className="project-box__badge">{project.badge} • {project.period}</span>
          <h3 style={{ fontSize: "1.45rem", marginTop: 12, marginBottom: 6 }}>{project.title}</h3>
          <p style={{ color: "var(--secondColor)", fontSize: "0.88rem" }}>{project.stack}</p>
        </div>

        <p style={{ color: "var(--whiteLight)", marginBottom: 20, lineHeight: 1.75 }}>
          {project.summary}
        </p>

        <h4 style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: 1.4, color: "var(--mainColor)", marginBottom: 12 }}>
          Architecture &amp; Key Highlights
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {project.highlights.map((h) => (
            <div key={h} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <CheckCircle2 size={17} style={{ color: "var(--green-alt)", marginTop: 3, flexShrink: 0 }} />
              <span style={{ color: "var(--whiteLight)", fontSize: "0.92rem" }}>{h}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 10,
                background: "var(--mainColor)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.86rem",
              }}
            >
              <Github size={16} /> View Repository
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.2)",
                color: "var(--white)",
                fontWeight: 600,
                fontSize: "0.86rem",
              }}
            >
              <ExternalLink size={16} /> Live Deployment
            </a>
          )}
          {project.apk && (
            <a
              href={project.apk}
              download="smart-expense-tracker.apk"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 10,
                border: "1px solid rgba(74, 222, 128, 0.45)",
                color: "var(--green-alt)",
                fontWeight: 600,
                fontSize: "0.86rem",
              }}
            >
              <Download size={16} /> Download APK
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
