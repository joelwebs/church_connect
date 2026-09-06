import { useState, FormEvent } from "react";
import PublicLayout from "../../components/layout/PublicLayout";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import "../../styles/public/contact.css";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const LAT = 5.5742, LNG = -0.2603;
  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.!2d${LNG}!3d${LAT}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnMjcuMSJOIDDCsDfigJgzNy45Ilc!5e0!3m2!1sen!2sgh!4v1600000000000!5m2!1sen!2sgh`;

  return (
    <PublicLayout>
      <section className="contact-hero">
        <span className="section-eyebrow">Get In Touch</span>
        <h1 className="contact-hero__title">We'd Love to Hear From You</h1>
        <p className="contact-hero__sub">
          Have a question, need prayer, or want to learn more about Christ Holy City Chapel Int'l? Reach out to us below.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-grid">
          {/* Form Side */}
          <div className="contact-form-card">
            <h3>Send Us a Message</h3>
            {submitted ? (
              <div className="contact-success">
                <CheckCircle2 size={48} className="contact-success__icon" />
                <h4>Thank You!</h4>
                <p>Your message has been received. Our team will get back to you shortly.</p>
                <button
                  className="btn-solid"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="e.g. John Mensah"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    required
                    placeholder="General Inquiry, Prayer Request, etc."
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="How can we help or pray for you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-solid" disabled={loading}>
                  {loading ? "Sending..." : "Send Message"} <Send size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Contact Details & Map Side */}
          <div className="contact-info-wrapper">
            <div className="info-card">
              <div className="info-item">
                <div className="info-icon"><MapPin size={22} /></div>
                <div>
                  <h4>Sanctuary Address</h4>
                  <p>Naa Atswei Street, Sakaman<br />Accra, Greater Accra, Ghana</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Phone size={22} /></div>
                <div>
                  <h4>Phone &amp; WhatsApp</h4>
                  <p>+233 20 000 0000 / +233 24 000 0000</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Mail size={22} /></div>
                <div>
                  <h4>Email Support</h4>
                  <p>info@holycitychapel.org</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Clock size={22} /></div>
                <div>
                  <h4>Church Office Hours</h4>
                  <p>Tuesday – Friday: 9:00 AM – 4:00 PM</p>
                </div>
              </div>
            </div>

            <div className="contact-map-frame">
              <iframe
                title="Church Location Map"
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "var(--radius-xl)", minHeight: "260px" }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
