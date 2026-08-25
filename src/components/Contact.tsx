import { useState } from "react";
import { personalInfo } from "../data/resume";
import "./Contact.css";

const contactCards = [
  {
    icon: "✉️",
    label: "Email",
    value: personalInfo.email,
    copyText: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: "📱",
    label: "Phone",
    value: personalInfo.phone,
    copyText: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
  {
    icon: "📍",
    label: "Location",
    value: personalInfo.location,
    copyText: personalInfo.location,
    href: undefined,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <section id="contact" className="section">
      <div className="section__container">
        <div className="section__header">
          <span className="section__label">Contact</span>
          <h2 className="section__title">Let's Work Together</h2>
          <p className="section__subtitle">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        <div className="contact__grid">
          {contactCards.map((card) => (
            <div
              className="contact__card animate-on-scroll"
              key={card.label}
              onClick={() => handleCopy(card.copyText, card.label)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCopy(card.copyText, card.label);
              }}
            >
              <div className="contact__card-icon">{card.icon}</div>
              <div className="contact__card-label">{card.label}</div>
              <div className="contact__card-value">
                {card.href ? (
                  <a
                    href={card.href}
                    style={{ color: "inherit", textDecoration: "none" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {card.value}
                  </a>
                ) : (
                  card.value
                )}
              </div>
              <div className="contact__card-hint">Click to copy</div>
            </div>
          ))}
        </div>

        {copied && (
          <div className="contact__copied">
            ✓ {copied} copied to clipboard!
          </div>
        )}
      </div>
    </section>
  );
}
