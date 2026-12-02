import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { fadeUpVariant, VIEWPORT_ONCE } from "../utils/motion";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import "./Contact.css";

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  topic: "Full Stack & AI Voice Systems",
  message: "",
};

export default function Contact() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 2200);
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setSubmittedNotice(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError("Please fill in your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${form.topic} — ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nTopic: ${form.topic}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(
      `Your email client is opening to send this message to ${personalInfo.email}.`
    );
    setForm(INITIAL_FORM);
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      copyable: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
      copyable: true,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: undefined,
      copyable: true,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="section__container">
        <motion.div
          className="section__header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <span className="section__eyebrow">Contact</span>
          <h2 className="section__title">Let&apos;s Build Something Impactful</h2>
          <p className="section__subtitle">
            Open to full-stack engineering roles, conversational AI voice architecture, and multi-tenant SaaS builds.
          </p>
        </motion.div>

        <div className="contact__layout">
          {/* Left: Direct Channels & Profiles */}
          <motion.div
            className="contact__channels"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div className="contact__card glass-panel" key={item.label}>
                  <div className="contact__card-icon">
                    <Icon size={20} />
                  </div>
                  <div className="contact__card-info">
                    <span className="contact__card-label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="contact__card-value">
                        {item.value}
                      </a>
                    ) : (
                      <span className="contact__card-value">{item.value}</span>
                    )}
                  </div>
                  {item.copyable && (
                    <button
                      type="button"
                      className="contact__copy-btn"
                      onClick={() => handleCopy(item.value, item.label)}
                      aria-label={`Copy ${item.label}`}
                      title={`Copy ${item.label}`}
                    >
                      {copiedLabel === item.label ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  )}
                </div>
              );
            })}

            <div className="contact__socials glass-panel">
              <h3 className="contact__socials-title">Profiles &amp; Links</h3>
              <div className="contact__socials-list">
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.social.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                >
                  <Globe size={16} />
                  <span>Live Portfolio</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Glassmorphic Contact Form */}
          <motion.form
            className="contact__form glass-panel"
            onSubmit={handleSubmit}
            noValidate
            variants={fadeUpVariant}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <h3 className="contact__form-title">Send a Direct Message</h3>
            <p className="contact__form-subtitle">
              Share your project goals or opportunity details — messages open cleanly in your mail client.
            </p>

            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact__input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact__input"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-topic" className="contact__label">
                Focus Area
              </label>
              <select
                id="contact-topic"
                className="contact__input"
                value={form.topic}
                onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
              >
                <option value="Full Stack & AI Voice Systems">Full Stack &amp; AI Voice Systems</option>
                <option value="Multi-Tenant Platform Architecture">Multi-Tenant Platform Architecture</option>
                <option value="Cloud Telephony (WebRTC / SIP / Telnyx)">Cloud Telephony (WebRTC / SIP / Telnyx)</option>
                <option value="Engineering Role / Collaboration">Engineering Role / Collaboration</option>
              </select>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                Message
              </label>
              <textarea
                id="contact-message"
                className="contact__input contact__textarea"
                rows={4}
                placeholder="Tell me about what you are building..."
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                required
              />
            </div>

            {formError && (
              <p className="contact__feedback contact__feedback--error" role="alert">
                {formError}
              </p>
            )}

            {submittedNotice && (
              <p className="contact__feedback contact__feedback--success" role="status">
                {submittedNotice}
              </p>
            )}

            <button type="submit" className="contact__submit">
              <Send size={16} />
              <span>Send Message</span>
            </button>
          </motion.form>
        </div>

        {copiedLabel && (
          <div className="contact__toast glass-panel" role="status" aria-live="polite">
            <Check size={15} />
            <span>{copiedLabel} copied to clipboard</span>
          </div>
        )}
      </div>
    </section>
  );
}
