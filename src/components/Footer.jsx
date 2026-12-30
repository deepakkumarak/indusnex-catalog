import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">IN</span>
            <span>
              <strong>{siteConfig.company.name}</strong>
              <small>INDUSTRIAL SOLUTIONS</small>
            </span>
          </Link>
          <p>
            Industrial machinery and integrated solutions designed around the
            way your business produces.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/industries">Industries</Link>
          <Link to="/machinery">Machinery catalogue</Link>
          <Link to="/about">About INDUSNEX</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href={`mailto:${siteConfig.contact.email}`}>
            <Mail size={16} />
            {siteConfig.contact.email}
          </a>
          <a href={`tel:${siteConfig.contact.phone}`}>
            <Phone size={16} />
            {siteConfig.contact.phone}
          </a>
          <span>
            <MapPin size={16} />
            {siteConfig.contact.location}
          </span>
        </div>
        <div className="footer-cta">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h3>Let's build your production line.</h3>
          <Link to="/contact" className="text-link">
            Talk to our team <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {siteConfig.company.name}. All rights
          reserved.
        </span>

        <nav className="footer-legal-links" aria-label="Legal links">
          <span className="footer-separator" aria-hidden="true">
            |
          </span>
          <Link to="/privacy">Privacy Policy</Link>
          <span className="footer-separator" aria-hidden="true">
            |
          </span>
          <Link to="/terms">Terms & Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}
