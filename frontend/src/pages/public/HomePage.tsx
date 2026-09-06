import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Mic,
  Calendar,
  HeartHandshake,
  Megaphone,
  Users,
  Bell,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Navigation,
  Clock,
  ChevronRight,
  Sparkles,
  Car,
  Baby,
  ImageOff,
  UserRound,
} from "lucide-react";
import "../../styles/public/home.css";
import {
  CHURCH_NAME,
  CHURCH_SHORT_NAME,
  CHURCH_ADDRESS,
  CHURCH_PHONE,
  CHURCH_EMAIL,
  SOCIAL_LINKS,
  SERVICE_SCHEDULE,
  CHURCH_STATS,
  LATEST_SERMON,
  THIS_WEEK,
  LEADERSHIP,
  NEW_HERE_INFO,
  QUICK_LINKS,
  HERO_IMAGE,
  GALLERY_IMAGES,
  TESTIMONIALS,
  getNextService,
  getRelativeServiceLabel,
} from "../../api/churchconfig";

type HeroStage = "initial" | "eyebrow" | "headline" | "sub" | "cta" | "done";
const HERO_ORDER: HeroStage[] = ["initial", "eyebrow", "headline", "sub", "cta", "done"];
const HERO_SEQ: { stage: HeroStage; delay: number }[] = [
  { stage: "eyebrow", delay: 80 },
  { stage: "headline", delay: 220 },
  { stage: "sub", delay: 420 },
  { stage: "cta", delay: 620 },
  { stage: "done", delay: 800 },
];

function useReveal() {
  const [stage, setStage] = useState<HeroStage>("initial");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("done");
      return;
    }
    const timers = HERO_SEQ.map(({ stage, delay }) => window.setTimeout(() => setStage(stage), delay));
    return () => timers.forEach(clearTimeout);
  }, []);
  return (targetStage: HeroStage) => HERO_ORDER.indexOf(stage) >= HERO_ORDER.indexOf(targetStage);
}

function useCountUp(rawValue: string, duration = 1500) {
  const match = rawValue.match(/^(\d+)(.*)$/);
  const target = match ? +match[1] : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(0);
  const animationFrame = useRef<number | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return;
    }
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * target));
      if (progress < 1) animationFrame.current = requestAnimationFrame(tick);
    };
    animationFrame.current = requestAnimationFrame(tick);
    return () => {
      if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
    };
  }, [target, duration]);
  return `${count}${suffix}`;
}

const FacebookIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const YoutubeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

// Renders a photo, but falls back to a neutral placeholder tile instead of
// a broken-image icon if the file hasn't been uploaded yet.
function GalleryTile({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);
  if (hasError) {
    return (
      <div className="gallery-tile gallery-tile-fallback" role="img" aria-label={alt}>
        <ImageOff size={26} aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className="gallery-tile">
      <img src={src} alt={alt} loading="lazy" onError={() => setHasError(true)} />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  const displayValue = useCountUp(value);
  return (
    <div className="stat-card">
      <span className="stat-value">{displayValue}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

// ── Church identity (used for map + directions) ───────────────────
const CHURCH_MAP_QUERY = encodeURIComponent(`${CHURCH_NAME}, ${CHURCH_ADDRESS}`);

function MapSection() {
  const [isLocating, setIsLocating] = useState(false);
  const [directionsOpened, setDirectionsOpened] = useState(false);

  const handleGetDirections = () => {
    setIsLocating(true);
    if (!("geolocation" in navigator)) {
      alert("Geolocation not supported on this device/browser.");
      setIsLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const origin = `${position.coords.latitude},${position.coords.longitude}`;
        window.open(
          `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${CHURCH_MAP_QUERY}&travelmode=driving`,
          "_blank"
        );
        setIsLocating(false);
        setDirectionsOpened(true);
      },
      () => {
        alert("Could not get your location. Please check your browser's location permissions.");
        setIsLocating(false);
      }
    );
  };

  // Query-based embed: resolves to the church's actual Google Maps listing
  // (once claimed/verified) instead of relying on a hand-guessed pin.
  const mapEmbedSrc = `https://www.google.com/maps?q=${CHURCH_MAP_QUERY}&output=embed`;

  return (
    <section id="location" className="map-section" aria-labelledby="location-heading">
      <div className="map-section-label">Find Us</div>
      <h2 id="location-heading" className="map-section-title">Visit {CHURCH_NAME}</h2>
      <p className="map-section-sub">We'd love to see you this Sunday. Here's how to find us.</p>

      <div className="map-grid">
        <div className="map-details">
          <div className="map-detail-item">
            <div className="map-detail-icon" aria-hidden="true"><MapPin size={22} /></div>
            <div>
              <h4>Location</h4>
              <p>{CHURCH_ADDRESS}</p>
            </div>
          </div>

          <div className="map-detail-item">
            <div className="map-detail-icon" aria-hidden="true"><Clock size={22} /></div>
            <div>
              <h4>Service Schedule</h4>
              <ul className="service-list">
                {SERVICE_SCHEDULE.map((service) => (
                  <li key={service.dayLabel}>
                    <span className="service-dot" aria-hidden="true"></span>
                    <div>
                      <strong>{service.dayLabel}</strong> — {service.name}
                      <span>{service.timeLabel}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button className="directions-btn" onClick={handleGetDirections} disabled={isLocating}>
            <Navigation size={18} strokeWidth={2.5} aria-hidden="true" />
            {isLocating ? "Getting your location..." : "Get Turn-by-Turn Directions"}
          </button>
          {directionsOpened && (
            <p className="directions-success" role="status">✓ Directions opened in Google Maps!</p>
          )}
          <a
            className="view-larger-map-link"
            href={`https://www.google.com/maps/search/?api=1&query=${CHURCH_MAP_QUERY}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View larger map on Google Maps <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="map-frame-wrapper">
          <iframe
            title={`${CHURCH_NAME} — Sakaman, Accra`}
            src={mapEmbedSrc}
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: "1rem" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const isRevealed = useReveal();
  const nextService = useMemo(() => getNextService(), []);
  const nextServiceCountdown = useMemo(() => getRelativeServiceLabel(nextService.date), [nextService]);
  const [leadershipPhotoError, setLeadershipPhotoError] = useState(false);

  const features = [
    { icon: Mic, title: "Sermons & Media", body: "Listen to uploaded Sunday sermons and weekly devotionals whenever you need them." },
    { icon: Calendar, title: "Events & Calendar", body: "Keep up with service times, ministry events, and special celebrations." },
    { icon: HeartHandshake, title: "Prayer Wall", body: "Share a prayer request and stand in faith together with your church family." },
    { icon: Megaphone, title: "Announcements", body: "Get updates and important news straight from leadership." },
    { icon: Users, title: "Fellowship Groups", body: "Find a cell group, Bible study, or ministry that feels like home." },
    { icon: Bell, title: "Member Notifications", body: "Get reminders for events, volunteer slots, and prayer calls." },
  ];

  return (
    <div className="home">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header id="site-header" className="nav">
        <div className="nav-brand">
          <span className="nav-wordmark">Holycity<em>Connect</em></span>
          <span className="nav-sub">{CHURCH_SHORT_NAME} Int'l</span>
        </div>
        <nav className="nav-links" aria-label="Primary">
          <Link to="/about" className="nav-ghost">About</Link>
          <Link to="/sign-in" className="nav-cta">Sign In <ChevronRight size={15} /></Link>
        </nav>
      </header>

      <main id="main-content">
        <section id="hero" className="hero" aria-label="Welcome">
          <div className="hero-media" aria-hidden="true">
            <img
              src={HERO_IMAGE}
              alt=""
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <div className="hero-media-overlay" />
          </div>

          <div className="hero-copy">
            <h1 className={`hero-heading${isRevealed("headline") ? " in" : ""}`}>
              Welcome to<br />
              <span className="hero-accent">{CHURCH_SHORT_NAME}</span>
            </h1>
            <p className={`hero-eyebrow${isRevealed("eyebrow") ? " in" : ""}`}>
              House Of Transfiguration · Psalm 92:12
            </p>
            <p className={`hero-description${isRevealed("sub") ? " in" : ""}`}>
              HolycityConnect keeps our church family connected: listen to sermons,
              share prayer requests, stay up to date on events, and grow together in faith — all in one place.
            </p>
            <div className={`hero-actions${isRevealed("cta") ? " in" : ""}`}>
              <Link to="/sign-up" className="btn-solid">Join the Community <ArrowRight size={18} /></Link>
              <Link to="/sign-in" className="btn-ghost">Member Sign In</Link>
            </div>
          </div>

          <div className={`hero-card-cluster${isRevealed("sub") ? " in" : ""}`} aria-hidden="true">
            <div className="cluster-card cluster-card-sermon">
              <div className="cluster-icon"><Mic size={20} /></div>
              <p>Latest Sermon<br /><strong>{LATEST_SERMON.title}</strong></p>
            </div>
            <div className="cluster-card cluster-card-service">
              <div className="cluster-icon"><Calendar size={20} /></div>
              <p>
                Next Service <span className="cluster-countdown">{nextServiceCountdown}</span>
                <br /><strong>{nextService.dayLabel} {nextService.timeLabel}</strong>
              </p>
            </div>
            <div className="cluster-card cluster-card-prayer">
              <div className="cluster-icon"><HeartHandshake size={20} /></div>
              <p>Prayer Wall<br /><strong>Submit Request</strong></p>
            </div>
            <div className="sermon-badge">
              <span className="badge-dot"></span> New Sermon Uploaded
            </div>
          </div>
        </section>

        <div id="stats" className="stats-band">
          {CHURCH_STATS.map((stat) => <Stat key={stat.label} value={stat.value} label={stat.label} />)}
        </div>

        {/* ── THIS WEEK (engagement) ─────────────────────────── */}
        <section id="this-week" className="this-week" aria-labelledby="this-week-heading">
          <h2 id="this-week-heading" className="this-week-title">This Week at {CHURCH_SHORT_NAME}</h2>
          <div className="this-week-grid">
            <div className="this-week-item">
              <div className="this-week-icon" aria-hidden="true"><Mic size={20} /></div>
              <div>
                <span className="this-week-label">Sermon Series</span>
                <span className="this-week-value">{THIS_WEEK.sermonSeries}</span>
              </div>
            </div>
            <div className="this-week-item">
              <div className="this-week-icon" aria-hidden="true"><Calendar size={20} /></div>
              <div>
                <span className="this-week-label">Upcoming Event</span>
                <span className="this-week-value">{THIS_WEEK.upcomingEvent.name} — {THIS_WEEK.upcomingEvent.when}</span>
              </div>
            </div>
            <div className="this-week-item">
              <div className="this-week-icon" aria-hidden="true"><HeartHandshake size={20} /></div>
              <div>
                <span className="this-week-label">Prayer Focus</span>
                <span className="this-week-value">{THIS_WEEK.prayerFocus}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="features" aria-labelledby="features-heading">
          <div className="features-head">
            <p className="section-eyebrow">What We Offer</p>
            <h2 id="features-heading" className="section-title">Stay Connected All Week</h2>
            <p className="section-body">
              Tools to help our church family stay close — accessible anytime, anywhere.
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature) => (
              <article className="feat-card" key={feature.title}>
                <div className="feat-card-icon" aria-hidden="true"><feature.icon size={22} /></div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── GALLERY ──────────────────────────────────────────── */}
        <section id="gallery" className="gallery" aria-labelledby="gallery-heading">
          <div className="gallery-head">
            <p className="section-eyebrow">Church Life</p>
            <h2 id="gallery-heading" className="section-title">A Glimpse of Our Church Family</h2>
            <p className="section-body">
              Moments from worship, fellowship, and service together.
            </p>
          </div>
          <div className="gallery-grid">
            {GALLERY_IMAGES.map((image) => (
              <GalleryTile key={image.src} src={image.src} alt={image.alt} />
            ))}
          </div>
        </section>

        {/* ── NEW HERE? (content & tone) ─────────────────────── */}
        <section id="new-here" className="new-here" aria-labelledby="new-here-heading">
          <div className="new-here-head">
            <p className="section-eyebrow">First Time Visiting?</p>
            <h2 id="new-here-heading" className="section-title">New Here? Here's What to Know</h2>
          </div>
          <div className="new-here-grid">
            {NEW_HERE_INFO.map((item, index) => {
              const NewHereIcon = [Sparkles, Car, Baby][index] ?? Sparkles;
              return (
                <div className="new-here-card" key={item.title}>
                  <div className="new-here-icon" aria-hidden="true"><NewHereIcon size={22} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── LEADERSHIP (content & tone) ────────────────────── */}
        <section id="leadership" className="leadership" aria-labelledby="leadership-heading">
          <div className="leadership-inner">
            <div className="leadership-photo">
              {leadershipPhotoError ? (
                <UserRound size={36} aria-hidden="true" />
              ) : (
                <img
                  src={LEADERSHIP.photo}
                  alt={`${LEADERSHIP.name}, ${LEADERSHIP.role}`}
                  onError={() => setLeadershipPhotoError(true)}
                />
              )}
            </div>
            <div className="leadership-info">
              <p className="section-eyebrow">Our Leadership</p>
              <h2 id="leadership-heading" className="leadership-name">{LEADERSHIP.name}</h2>
              <p className="leadership-role">{LEADERSHIP.role}</p>
              <p className="leadership-blurb">{LEADERSHIP.blurb}</p>
              <Link to="/about" className="leadership-link">
                Meet the full leadership team <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section id="testimonial" className="testimonial" aria-label="Member testimonials">
          <div className={`testimonial-grid${TESTIMONIALS.length > 1 ? " multi" : ""}`}>
            {TESTIMONIALS.map((testimonial) => (
              <div className="testimonial-inner" key={testimonial.name}>
                <div className="testimonial-quote-mark" aria-hidden="true">"</div>
                <blockquote>{testimonial.quote}</blockquote>
                <footer>— {testimonial.name}, {testimonial.detail}</footer>
              </div>
            ))}
          </div>
        </section>

        <MapSection />

        <section id="cta" className="cta-banner" aria-labelledby="cta-heading">
          <div className="cta-banner-inner">
            <h2 id="cta-heading">Ready to Join Our Church Family?</h2>
            <p>Create your account and stay connected with your church family, near or far.</p>
            <Link to="/sign-up" className="cta-banner-button">
              Join HolycityConnect <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <footer id="site-footer" className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="footer-wordmark">HolyCity<em>Connect</em></span>
            <p>A church community built on faith, love, and service. Join us in person or online.</p>
            <div className="footer-socials">
              {SOCIAL_LINKS.facebook && <a href={SOCIAL_LINKS.facebook} aria-label="Facebook"><FacebookIcon /></a>}
              {SOCIAL_LINKS.instagram && <a href={SOCIAL_LINKS.instagram} aria-label="Instagram"><InstagramIcon /></a>}
              {SOCIAL_LINKS.youtube && <a href={SOCIAL_LINKS.youtube} aria-label="YouTube"><YoutubeIcon /></a>}
            </div>
          </div>

          <div className="footer-column">
            <h5>Explore</h5>
            <ul>
              {QUICK_LINKS.map((link) => (
                <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h5>Service Times</h5>
            <ul>
              {SERVICE_SCHEDULE.map((service) => (
                <li key={service.dayLabel}>
                  <strong>{service.dayLabel}</strong><br />{service.name} — {service.timeLabel}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h5>Visit Us</h5>
            <ul>
              <li><MapPin size={15} aria-hidden="true" /><span>{CHURCH_ADDRESS}</span></li>
              <li><Phone size={15} aria-hidden="true" /><span>{CHURCH_PHONE}</span></li>
              <li><Mail size={15} aria-hidden="true" /><span>{CHURCH_EMAIL}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {CHURCH_NAME}. All rights reserved.</span>
          <span>Powered by <strong>HolyCityConnect</strong></span>
        </div>
      </footer>
    </div>
  );
}