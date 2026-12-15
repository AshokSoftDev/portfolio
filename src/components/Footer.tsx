import { ArrowUp } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer wrap">
      <span>© {new Date().getFullYear()} <a href={personalInfo.social.portfolio}>{personalInfo.fullName}</a></span>
      <a href="#hero">Back to top <ArrowUp size={15} /></a>
    </footer>
  );
}
