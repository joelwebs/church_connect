import PublicLayout from "../../components/layout/PublicLayout";
import { Heart, Compass, ShieldCheck, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/public/about.css";

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Love & Fellowship",
      body: "We believe in creating an inclusive, warm environment where everyone is welcomed as family.",
    },
    {
      icon: Compass,
      title: "Spiritual Growth",
      body: "Empowering believers through sound doctrine, prayer, and deep study of the Word of God.",
    },
    {
      icon: ShieldCheck,
      title: "Integrity & Service",
      body: "Serving our local community in Sakaman and beyond with truth, honor, and compassion.",
    },
    {
      icon: Users,
      title: "Community Outreach",
      body: "Actively reaching out to transform lives and uplift families spiritually and socially.",
    },
  ];

  const milestones = [
    { year: "2004", title: "Foundation", desc: "Christ Holy City Chapel Int'l was established with a mission to spread hope." },
    { year: "2012", title: "Campus Expansion", desc: "Moved to our permanent worship sanctuary on Naa Atswei Street in Sakaman." },
    { year: "2020", title: "Digital Ministry", desc: "Launched online services & remote fellowship groups to connect members globally." },
    { year: "2026", title: "HolyCityConnect", desc: "Introduced our custom digital portal for sermon streaming, prayer walls & groups." },
  ];

  return (
    <PublicLayout>
      {/* Hero Banner */}
      <section className="about-hero">
        <div className="about-hero__content">
          <span className="section-eyebrow">Who We Are</span>
          <h1 className="about-hero__title">
            A House of Hope, Faith, <br />
            <span className="hero__accent">&amp; Unconditional Love</span>
          </h1>
          <p className="about-hero__sub">
            Christ Holy City Chapel Int'l is dedicated to building a vibrant, faith-filled community in Sakaman, Accra. We are a house of prayer for all nations.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="about-values">
        <div className="about-values__header">
          <span className="section-eyebrow">Our Core Values</span>
          <h2 className="section-title">What Drives Our Mission</h2>
        </div>

        <div className="about-values__grid">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="value-card">
                <div className="value-card__icon">
                  <Icon size={26} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* History & Timeline */}
      <section className="about-history">
        <div className="about-history__header">
          <span className="section-eyebrow">Our Journey</span>
          <h2 className="section-title">Two Decades of Grace</h2>
        </div>

        <div className="timeline">
          {milestones.map((m, idx) => (
            <div key={m.year} className={`timeline-item ${idx % 2 === 0 ? "left" : "right"}`}>
              <div className="timeline-badge">{m.year}</div>
              <div className="timeline-content">
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="cta-banner" style={{ borderTop: "none" }}>
        <div className="cta-banner__inner">
          <h2>Experience Grace With Us</h2>
          <p>Whether you're visiting for the first time or looking for a church home, you are welcome here.</p>
          <Link to="/sign-up" className="cta-banner__btn">
            Become a Member <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
