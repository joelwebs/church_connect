// ─────────────────────────────────────────────────────────────────
// Single source of truth for editable church content.
// Update values here — the homepage (and eventually other pages)
// reads from this file instead of having text hardcoded in JSX.
// Lines marked TODO are placeholders that should be replaced with
// real church information before launch.
// ─────────────────────────────────────────────────────────────────

export const CHURCH_NAME = "Christ Holy City Chapel International";
export const CHURCH_SHORT_NAME = "Christ Holy City Chapel";
export const CHURCH_ADDRESS = "Naa Atswei Street, Sakaman, Accra, Ghana";
export const CHURCH_PHONE = "+233 20 000 0000"; // TODO: real phone number
export const CHURCH_EMAIL = "info@holycitychapel.org"; // TODO: real email

// ── IMAGES ──────────────────────────────────────────────────────
// Drop real files into your app's `public/images/` folder (create the
// `gallery` subfolder too) using these exact names, or update the paths
// below to match wherever you place them. Every image has a safe fallback
// in the UI, so nothing breaks before the real files are added.

// Wide, well-lit shot works best — worship, the sanctuary, or a full crowd.
// Recommended size: ~1920x1080, landscape.
export const HERO_IMAGE = "/images/hero-congregation.jpg";

// 6–8 photos of church life: worship, fellowship, kids' ministry, baptisms,
// outreach, etc. Square-ish photos crop most cleanly into the grid.
export const GALLERY_IMAGES = [
  { src: "/images/gallery/worship-1.jpg", alt: "Congregation worshipping during Sunday service" },
  { src: "/images/gallery/fellowship-1.jpg", alt: "Members fellowshipping after service" },
  { src: "/images/gallery/kids-ministry-1.jpg", alt: "Children's ministry activity" },
  { src: "/images/gallery/prayer-1.jpg", alt: "Members in prayer together" },
  { src: "/images/gallery/choir-1.jpg", alt: "Church choir leading worship" },
  { src: "/images/gallery/outreach-1.jpg", alt: "Church community outreach event" },
]; // TODO: replace src paths and alt text with your real photos/captions

export const SOCIAL_LINKS = {
  facebook: "", // TODO: e.g. "https://facebook.com/holycitychapel"
  instagram: "", // TODO
  youtube: "", // TODO
};

// day: 0 = Sunday ... 6 = Saturday
export const SERVICE_SCHEDULE = [
  { day: 0, hour: 8, minute: 30, dayLabel: "Sunday", timeLabel: "8:30 AM", name: "Church Service" },
  { day: 3, hour: 10, minute: 0, dayLabel: "Wednesday", timeLabel: "10:00 AM", name: "Prophetic & Deliverance" },
  { day: 5, hour: 19, minute: 0, dayLabel: "Friday", timeLabel: "7:00 PM", name: "Evening Prayers" },
];

// TODO: replace with your church's real figures, or remove the stats
// band from the homepage if you'd rather not display numbers.
export const CHURCH_STATS = [
  { value: "12", label: "Active Ministries" },
  { value: "3", label: "Weekly Services" },
  { value: "20+", label: "Years of Ministry" },
];

// Shown on the hero card and "This Week" strip. Since sermons are
// uploaded (not livestreamed), this points to the latest upload
// rather than a "live now" indicator.
// TODO: wire this to your sermons list/CMS so it updates automatically
// instead of being edited by hand each week.
export const LATEST_SERMON = {
  title: "Walking in Purpose",
  speaker: "Pastor [Full Name]",
  postedLabel: "Posted last Sunday",
  url: "/sermons",
};

// TODO: update weekly, or replace with a fetch from your events/
// announcements system once one exists.
export const THIS_WEEK = {
  sermonSeries: "Walking in Purpose",
  upcomingEvent: { name: "Youth Fellowship Night", when: "Saturday, 5:00 PM" },
  prayerFocus: "Families & Marriages",
};

// TODO: replace with the real senior pastor's name, role, short bio,
// and a photo (swap the placeholder icon for an <img> once you have one).
export const LEADERSHIP = {
  name: "Pastor [Full Name]",
  role: "Senior Pastor",
  blurb:
    "Leading our church family in the Word, in prayer, and in service to the Sakaman community.",
  // TODO: add a real headshot here. Until then, the UI falls back to an icon.
  photo: "/images/leadership/senior-pastor.jpg",
};

// TODO: adjust wording to match your church's actual visitor experience
// (dress code, parking situation, kids' ministry logistics, etc.)
export const NEW_HERE_INFO = [
  {
    title: "What to Expect",
    body: "Come as you are. Services include worship, the Word, and prayer — casual or formal dress, everyone is welcome.",
  },
  {
    title: "Parking & Directions",
    body: "On-site parking is available. Use the directions button below, or ask any usher for help when you arrive.",
  },
  {
    title: "For Your Children",
    body: "Kids' ministry runs alongside the main Sunday service, so the whole family can be part of church together.",
  },
];

export const QUICK_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Sermons", to: "/sermons" },
  { label: "Events", to: "/events" },
  { label: "Join Us", to: "/sign-up" },
  { label: "Sign In", to: "/sign-in" },
];

// TODO: add a second or third real testimonial (with permission) so the
// section doesn't rely on just one voice. Add/remove entries freely —
// the layout adapts to 1, 2, or 3 items.
export const TESTIMONIALS = [
  {
    quote:
      "Being part of this church family has meant more than we expected — from the sermons to the prayer support, we finally feel truly known.",
    name: "The Mensah Family",
    detail: "Members since 2019",
  },
];

// Returns whichever upcoming service is soonest from right now, including
// its exact date/time, so the homepage always shows the correct "next
// service" (and a countdown) without manual edits.
export function getNextService(now: Date = new Date()) {
  let next = SERVICE_SCHEDULE[0];
  let nextDate: Date | null = null;

  for (const service of SERVICE_SCHEDULE) {
    const candidate = new Date(now);
    const daysUntil = (service.day - now.getDay() + 7) % 7;
    candidate.setDate(now.getDate() + daysUntil);
    candidate.setHours(service.hour, service.minute, 0, 0);
    if (candidate <= now) candidate.setDate(candidate.getDate() + 7);

    if (!nextDate || candidate < nextDate) {
      nextDate = candidate;
      next = service;
    }
  }
  return { ...next, date: nextDate as Date };
}

// Turns a target Date into a short, friendly countdown label like
// "Today · in 3h 20m", "Tomorrow", or "In 3 days".
export function getRelativeServiceLabel(target: Date, now: Date = new Date()) {
  const diffMs = target.getTime() - now.getTime();
  const diffMinutes = Math.round(diffMs / 60000);
  const diffHours = Math.floor(diffMinutes / 60);
  const remainingMinutes = diffMinutes % 60;
  const diffDays = Math.floor(diffHours / 24);

  const isSameDay = target.toDateString() === now.toDateString();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const isTomorrow = target.toDateString() === tomorrow.toDateString();

  if (isSameDay) {
    if (diffHours <= 0) return `In ${diffMinutes}m`;
    return `In ${diffHours}h ${remainingMinutes}m`;
  }
  if (isTomorrow) return "Tomorrow";
  return `In ${diffDays} days`;
}