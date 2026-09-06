import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Megaphone,
  Mic,
  Calendar,
  HeartHandshake,
  Users,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Search,
} from "lucide-react";
import "../../styles/portal/dashboard_layout.css";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role?: "member" | "group_leader" | "admin";
}

export default function DashboardLayout({ children, role = "member" }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/sign-in");
  };

  const navItems = [
    { label: "Overview", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Announcements", icon: Megaphone, path: "/announcements" },
    { label: "Sermons & Media", icon: Mic, path: "/sermons" },
    { label: "Events Calendar", icon: Calendar, path: "/events" },
    { label: "Prayer Requests", icon: HeartHandshake, path: "/prayer-requests" },
    { label: "Fellowship Groups", icon: Users, path: "/groups" },
    { label: "Notifications", icon: Bell, path: "/notifications" },
    { label: "My Profile", icon: User, path: "/profile" },
  ];

  return (
    <div className="portal-container">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && <div className="portal-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar Navigation */}
      <aside className={`portal-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <Link to="/">
            <span className="nav__wordmark">HolyCity<em>Connect</em></span>
          </Link>
          <span className="role-badge">{role.replace("_", " ")}</span>
        </div>

        <nav className="sidebar-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-item ${active ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="portal-main">
        {/* Top Header */}
        <header className="portal-header">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="header-search">
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Search sermons, events, announcements..." />
          </div>

          <div className="header-actions">
            <Link to="/notifications" className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="unread-dot" />
            </Link>

            <Link to="/profile" className="user-avatar-badge">
              <div className="avatar-circle">M</div>
              <div className="user-info">
                <span className="user-name">Member Portal</span>
                <span className="user-role">Active Member</span>
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="portal-content">{children}</main>
      </div>
    </div>
  );
}
