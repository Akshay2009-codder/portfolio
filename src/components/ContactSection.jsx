import React, { useState } from "react";
import { PROFILE } from "../data/portfolioData";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Collaboration Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-title">
          <h5>— contact me</h5>
          <h2>Let&apos;s collaborate</h2>
        </div>

        <div className="sub">
          Got a project idea, ML research challenge, or internship opportunity? <br />
          Feel free to reach out and let&apos;s build something intelligent.
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-row">
            <div className="side">
              <label htmlFor="name">Your Name</label>
              <input
                placeholder="Enter your name"
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="side">
              <label htmlFor="email">Your Email</label>
              <input
                placeholder="Enter your email address"
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="textarea">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              placeholder="Hi Akshay, I'd like to discuss a project or internship with you..."
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit">Send Message.</button>
        </form>
      </div>
    </section>
  );
}
