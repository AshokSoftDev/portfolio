import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        <div className="footer__links">
          <a
            className="footer__link"
            href="mailto:ashoksubramanian24@gmail.com"
            aria-label="Send email"
          >
            ✉️ Email
          </a>
          <a
            className="footer__link"
            href="tel:+919597098800"
            aria-label="Call phone"
          >
            📱 Phone
          </a>
          <a
            className="footer__link"
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            🐙 GitHub
          </a>
          <a
            className="footer__link"
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            💼 LinkedIn
          </a>
        </div>

        <p className="footer__copy">
          © {year} <span className="footer__copy-accent">Ashok S</span>. All rights reserved.
        </p>

        <p className="footer__tech">
          Built with React + TypeScript • Designed with ❤️
        </p>
      </div>
    </footer>
  );
}
