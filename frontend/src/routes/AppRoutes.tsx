import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/public/HomePage";
import AboutPage from "../pages/public/AboutPage";
import ContactPage from "../pages/public/ContactPage";

import SignInPage from "../pages/auth/SignInPage";
import SignUpPage from "../pages/auth/SignUpPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";

import MemberDashboard from "../pages/member/Dashboard";
import AnnouncementsPage from "../pages/member/AnnouncementsPage";
import SermonsPage from "../pages/member/SermonsPage";
import EventsPage from "../pages/member/EventsPage";
import PrayerRequestsPage from "../pages/member/PrayerRequestsPage";
import GroupsPage from "../pages/member/GroupsPage";
import GroupDetailsPage from "../pages/member/GroupDetailsPage";
import NotificationsPage from "../pages/member/NotificationsPage";
import ProfilePage from "../pages/member/ProfilePage";

import AdminDashboard from "../pages/admin/Dashboard";
import AdminMembersPage from "../pages/admin/MembersPage";
import AdminGroupsPage from "../pages/admin/GroupsPage";
import AdminAnnouncementsPage from "../pages/admin/AnnouncementsPage";
import AdminSermonsPage from "../pages/admin/SermonsPage";
import AdminEventsPage from "../pages/admin/EventsPage";
import AdminPrayerRequestsPage from "../pages/admin/PrayerRequestsPage";
import AdminNotificationsPage from "../pages/admin/NotificationsPage";
import AdminSettingsPage from "../pages/admin/SettingsPage";

import GroupLeaderDashboard from "../pages/group-leader/Dashboard";
import MyGroupPage from "../pages/group-leader/MyGroupPage";
import GroupMembersPage from "../pages/group-leader/MembersPage";
import GroupAnnouncementsPage from "../pages/group-leader/GroupAnnouncementsPage";
import GroupEventsPage from "../pages/group-leader/GroupEventsPage";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* Authentication */}
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Member */}
      <Route path="/dashboard" element={<MemberDashboard />} />
      <Route path="/announcements" element={<AnnouncementsPage />} />
      <Route path="/sermons" element={<SermonsPage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/prayer-requests" element={<PrayerRequestsPage />} />
      <Route path="/groups" element={<GroupsPage />} />
      <Route path="/groups/:id" element={<GroupDetailsPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* Group Leader */}
      <Route
        path="/group-leader"
        element={<GroupLeaderDashboard />}
      />

      <Route
        path="/group-leader/my-group"
        element={<MyGroupPage />}
      />

      <Route
        path="/group-leader/members"
        element={<GroupMembersPage />}
      />

      <Route
        path="/group-leader/announcements"
        element={<GroupAnnouncementsPage />}
      />

      <Route
        path="/group-leader/events"
        element={<GroupEventsPage />}
      />

      {/* Admin */}
      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/members"
        element={<AdminMembersPage />}
      />

      <Route
        path="/admin/groups"
        element={<AdminGroupsPage />}
      />

      <Route
        path="/admin/announcements"
        element={<AdminAnnouncementsPage />}
      />

      <Route
        path="/admin/sermons"
        element={<AdminSermonsPage />}
      />

      <Route
        path="/admin/events"
        element={<AdminEventsPage />}
      />

      <Route
        path="/admin/prayer-requests"
        element={<AdminPrayerRequestsPage />}
      />

      <Route
        path="/admin/notifications"
        element={<AdminNotificationsPage />}
      />

      <Route
        path="/admin/settings"
        element={<AdminSettingsPage />}
      />

    </Routes>
  );
}