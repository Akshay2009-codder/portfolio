import React, { useEffect, useRef, useState } from "react";
import { Award, X } from "lucide-react";
import { CERTIFICATES } from "../data/portfolioData";

export default function CertificationsTunnel() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const update3DTunnel = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const totalHeight = rect.height - viewHeight;
      if (totalHeight <= 0) return;

      let progress = -rect.top / totalHeight;
      progress = Math.max(0, Math.min(1, progress));

      const totalCards = CERTIFICATES.length;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const targetProgress = 0.06 + (index / Math.max(1, totalCards - 1)) * 0.88;
        const diff = progress - targetProgress;

        let translateZ = -2000;
        let translateX = 0;
        let translateY = 0;
        let rotateY = 0;
        let rotateZ = 0;
        let opacity = 0;
        let filter = "blur(10px)";

        if (diff < -0.17) {
          translateZ = -2000;
          opacity = 0;
        } else if (diff >= -0.17 && diff < 0) {
          const t = (diff + 0.17) / 0.17;
          const ease = t * t;
          translateZ = -2000 + ease * 2000;
          opacity = ease;
          filter = `blur(${(1 - ease) * 10}px)`;
          const dir = index % 2 === 0 ? 1 : -1;
          rotateY = dir * (1 - ease) * 85;
          rotateZ = dir * (1 - ease) * 14;
        } else if (diff >= 0 && diff < 0.17) {
          const t = diff / 0.17;
          const ease = t * t;
          translateZ = ease * 700;
          opacity = 1 - ease;
          filter = "none";
          const dir = index % 2 === 0 ? -1 : 1;
          translateX = dir * ease * 680;
          translateY = -ease * 140;
          rotateY = -dir * ease * 45;
          rotateZ = dir * ease * 18;
        } else {
          translateZ = 700;
          opacity = 0;
        }

        card.style.transform = `translate(-50%, -50%) translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
        card.style.opacity = opacity;
        card.style.filter = filter;
        card.style.pointerEvents = opacity > 0.65 ? "auto" : "none";
        card.style.zIndex = Math.round(opacity * 100);
      });
    };

    const onScroll = () => window.requestAnimationFrame(update3DTunnel);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update3DTunnel);
    update3DTunnel();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update3DTunnel);
    };
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCert]);

  return (
    <>
      <section ref={sectionRef} id="certifications" className="certifications">
        <div className="cert-sticky-wrapper">
          <div className="certifications-title">
            <h5>— learning &amp; achievements</h5>
            <h2>Certifications &amp; Awards</h2>
            <p className="certifications-sub">
              Scroll to fly through · Click any certificate to inspect
            </p>
          </div>

          <div className="cert-3d-scene">
            {CERTIFICATES.map((cert, idx) => (
              <div
                key={cert.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="cert-card"
                onClick={() => setSelectedCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedCert(cert);
                }}
              >
                <div className="cert-thumbnail">
                  {cert.image ? (
                    <img src={cert.image} alt={cert.title} />
                  ) : (
                    <div
                      className="cert-pdf-placeholder"
                      style={{
                        background: `linear-gradient(135deg, ${cert.color}22, rgba(10, 17, 34, 0.9))`,
                      }}
                    >
                      <Award size={42} style={{ color: cert.color }} />
                      <span
                        style={{
                          color: cert.color,
                          fontSize: 11,
                          textTransform: "uppercase",
                          letterSpacing: 1.2,
                          fontWeight: 700,
                        }}
                      >
                        {cert.badgeText}
                      </span>
                    </div>
                  )}
                </div>

                <div className="cert-info">
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        className={`cert-modal ${selectedCert ? "active" : ""}`}
        onClick={() => setSelectedCert(null)}
        role="dialog"
        aria-modal="true"
      >
        {selectedCert && (
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate"
            >
              <X size={24} />
            </button>

            <div className="cert-modal-body">
              {selectedCert.image ? (
                <img src={selectedCert.image} alt={selectedCert.title} />
              ) : (
                <div
                  style={{
                    width: "100%",
                    padding: "48px 24px",
                    borderRadius: 14,
                    border: `1px solid ${selectedCert.color}55`,
                    background: `linear-gradient(135deg, ${selectedCert.color}22, rgba(11,11,15,0.95))`,
                    textAlign: "center",
                  }}
                >
                  <Award size={56} style={{ color: selectedCert.color, marginBottom: 14 }} />
                  <h3 style={{ fontSize: "1.4rem", marginBottom: 6 }}>{selectedCert.title}</h3>
                  <p style={{ color: selectedCert.color, fontWeight: 700 }}>{selectedCert.issuer}</p>
                </div>
              )}

              <div style={{ textAlign: "center", maxWidth: 640 }}>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 6 }}>{selectedCert.title}</h3>
                <p style={{ color: "var(--mainColor)", fontSize: "0.85rem", fontWeight: 600, marginBottom: 8 }}>
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
                <p style={{ color: "var(--whiteLight)", fontSize: "0.92rem" }}>
                  {selectedCert.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
