import DashboardLayout from "../../components/layout/DashboardLayout";
import {
  Calendar,
  Mic,
  HeartHandshake,
  Users,
  Megaphone,
  ArrowRight,
  Play,
  Clock,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/portal/member_dashboard.css";

export default function MemberDashboard() {
  const stats = [
    { label: "Upcoming Events", val: "3", icon: Calendar, color: "#0d9488" },
    { label: "Sermons Listened", val: "14", icon: Mic, color: "#0284c7" },
    { label: "Prayer Requests", val: "2", icon: HeartHandshake, color: "#8b5cf6" },
    { label: "Group Membership", val: "1", icon: Users, color: "#f59e0b" },
  ];

  const announcements = [
    {
      id: 1,
      title: "Special Praise & Thanksgiving Service",
      date: "Sunday, Sep 7",
      tag: "Event",
      desc: "Join us this Sunday at 8:30 AM for a powerful session of worship and testimonies.",
    },
    {
      id: 2,
      title: "Wednesday Prophetic & Deliverance Service",
      date: "Wednesday, Sep 10",
      tag: "Midweek",
      desc: "Come expectant as we gather on Naa Atswei Street for deliverance and prophetic insights at 10:00 AM.",
    },
  ];

  return (
    <DashboardLayout role="member">
      {/* Welcome Banner */}
      <section className="dash-welcome">
        <div className="dash-welcome__copy">
          <div className="dash-badge">
            <Sparkles size={14} /> Member Portal
          </div>
          <h1>Welcome back, Member!</h1>
          <p>
            Stay connected with Christ Holy City Chapel Int'l. Explore recent sermons, submit prayer requests, or check upcoming events.
          </p>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <div className="dash-stats-grid">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="dash-stat-card">
              <div className="dash-stat-icon" style={{ background: `${s.color}15`, color: s.color }}>
                <Icon size={22} />
              </div>
              <div className="dash-stat-info">
                <span className="dash-stat-val">{s.val}</span>
                <span className="dash-stat-lbl">{s.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Featured Sermon & Announcements */}
      <div className="dash-grid">
        {/* Left Column: Featured Sermon & Quick Actions */}
        <div className="dash-main-col">
          {/* Latest Sermon Card */}
          <div className="sermon-widget-card">
            <div className="sermon-widget-badge">Latest Sermon</div>
            <h3>Walking in Divine Favor and Purpose</h3>
            <p className="sermon-meta">
              <span><Clock size={14} /> 45 mins</span>
              <span>• Speaker: Apostle John</span>
            </p>

            <div className="sermon-player-preview">
              <button className="play-circle-btn">
                <Play size={24} fill="#fff" />
              </button>
              <div className="player-track-info">
                <span className="track-title">Sunday Main Service Sermon</span>
                <div className="player-progress-bar">
                  <div className="player-progress" style={{ width: "35%" }}></div>
                </div>
              </div>
            </div>

            <div className="card-action-bar">
              <Link to="/sermons" className="link-with-icon">
                Browse All Sermons <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-card">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <Link to="/prayer-requests" className="action-btn-item">
                <HeartHandshake size={20} />
                <span>Submit Prayer</span>
              </Link>
              <Link to="/events" className="action-btn-item">
                <Calendar size={20} />
                <span>View Events</span>
              </Link>
              <Link to="/groups" className="action-btn-item">
                <Users size={20} />
                <span>My Groups</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Announcements */}
        <div className="dash-side-col">
          <div className="announcements-widget">
            <div className="widget-header">
              <h3><Megaphone size={18} /> Announcements</h3>
              <Link to="/announcements" className="see-all">See all</Link>
            </div>

            <div className="announcements-list">
              {announcements.map((a) => (
                <div key={a.id} className="announcement-item">
                  <span className="ann-tag">{a.tag}</span>
                  <h4>{a.title}</h4>
                  <p>{a.desc}</p>
                  <span className="ann-date">{a.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
