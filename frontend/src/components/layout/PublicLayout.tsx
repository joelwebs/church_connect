import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import "../../styles/public/home.css";

const FB = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const IG = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const YT = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

interface PublicLayoutProps {
  children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  const location = useLocation();

  return (
    <div className="home">
      {/* Shared Modern Navbar */}
      <header className="nav">
        <div className="nav__brand">
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            <span className="nav__wordmark">HolyCity<em>Connect</em></span>
            <span className="nav__sub">Christ Holy City Chapel Int'l</span>
          </Link>
        </div>
        <nav className="nav__links">
          <Link to="/" className={`nav__ghost ${location.pathname === "/" ? "active" : ""}`}>Home</Link>
          <Link to="/about" className={`nav__ghost ${location.pathname === "/about" ? "active" : ""}`}>About</Link>
          <Link to="/contact" className={`nav__ghost ${location.pathname === "/contact" ? "active" : ""}`}>Contact</Link>
          <Link to="/sign-in" className="nav__cta">Sign In <ChevronRight size={15} /></Link>
        </nav>
      </header>

      {/* Page Content */}
      <main>{children}</main>

      {/* Shared Footer */}
      <footer className="footer">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <span className="footer__wordmark">HolyCity<em>Connect</em></span>
            <p>A vibrant community built on faith, love, and service. Join us in person or online.</p>
            <div className="footer__socials">
              <a href="#" aria-label="Facebook"><FB /></a>
              <a href="#" aria-label="Instagram"><IG /></a>
              <a href="#" aria-label="YouTube"><YT /></a>
            </div>
          </div>

          <div className="footer__col">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/sign-up">Join Us</Link></li>
              <li><Link to="/sign-in">Sign In</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h5>Service Times</h5>
            <ul>
              <li><strong>Sunday</strong><br />Church Service — 8:30 AM</li>
              <li><strong>Wednesday</strong><br />Prophetic & Deliverance — 10:00 AM</li>
              <li><strong>Friday</strong><br />Evening Prayers — 7:00 PM</li>
            </ul>
          </div>

          <div className="footer__col">
            <h5>Contact</h5>
            <ul>
              <li><MapPin size={15} /><span>Naa Atswei St, Sakaman, Accra</span></li>
              <li><Phone size={15} /><span>+233 20 000 0000</span></li>
              <li><Mail size={15} /><span>info@holycitychapel.org</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Christ Holy City Chapel International. All rights reserved.</span>
          <span>Powered by <strong>HolyCityConnect</strong></span>
        </div>
      </footer>
    </div>
  );
}
