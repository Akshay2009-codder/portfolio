import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <hr />
        <div className="footer-head">
          <h5>Say Hello</h5>
          <div className="link-container">
            <div className="footer-links">
              <p>
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail size={16} />
                  <span>{PROFILE.email}</span>
                </a>
              </p>
            </div>

            <div className="footer-links social-links">
              <p>
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <Github size={22} /> GH
                </a>
              </p>
              <p>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={22} /> LN
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="footer-copy">&copy; {PROFILE.name} 2026</div>
      </div>
    </footer>
  );
}
