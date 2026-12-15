import { useEffect, useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { SocialLinks, Resume, MagneticLink } from "./Actions";
import Reveal from "./Reveal";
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
  const [copyError, setCopyError] = useState(false);
  useEffect(() => {
    if (!copiedLabel && !copyError) return;
    const timer = setTimeout(() => {
      setCopiedLabel(null);
      setCopyError(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, [copiedLabel, copyError]);

  async function handleCopy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyError(false);
      setCopiedLabel(label);
    } catch {
      setCopiedLabel(null);
      setCopyError(true);
    }
  }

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
      `Send the draft in your email app. If it didn’t open, email ${personalInfo.email} directly.`
    );
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Contact</div>
          <h2>Let’s build what’s next.</h2>
          <div className="contact-actions">
            <MagneticLink className="primary" href={`mailto:${personalInfo.email}`}>
              Email me <Mail size={18} />
            </MagneticLink>
            <Resume />
          </div>
        </Reveal>
        <div className="contact-layout">
          <div>
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <div className="channel" key={label}>
                <Icon size={18} />
                {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                <button onClick={() => handleCopy(value, label)} aria-label={`Copy ${label}`}>
                  {copiedLabel === label ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            ))}
            <SocialLinks />
            <p role="status">{copyError ? "Copy unavailable. Select the text to copy it manually." : copiedLabel && `${copiedLabel} copied`}</p>
          </div>
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">
                  Name
                </label>
                <input
                  id="contact-name" autoComplete="name"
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
                  id="contact-email" autoComplete="email"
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

            <button type="submit" className="button primary">
              <Send size={16} />
              <span>Open email draft</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
