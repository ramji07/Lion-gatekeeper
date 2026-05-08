import {
  Activity,
  AlarmClock,
  BarChart3,
  Blocks,
  CalendarClock,
  Flame,
  Gauge,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Target,
  TimerReset,
  Trophy,
  Zap
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export const features = [
  {
    title: "Website Blocker",
    description: "Create focused blocklists for distracting websites and protect your attention during important work.",
    icon: Blocks
  },
  {
    title: "Social Media Blocker",
    description: "Reduce compulsive checking by placing social platforms behind intentional focus rules.",
    icon: Smartphone
  },
  {
    title: "Pomodoro Timer",
    description: "Run structured focus cycles with scheduled breaks and clear session momentum.",
    icon: TimerReset
  },
  {
    title: "Focus Sessions",
    description: "Launch timed work blocks that keep your workflow clean, direct, and interruption-resistant.",
    icon: Target
  },
  {
    title: "Deep Work Mode",
    description: "Activate a stricter environment for writing, coding, studying, planning, or creative execution.",
    icon: Zap
  },
  {
    title: "Emergency Lock",
    description: "Add friction when discipline is low and make distracting exits harder to justify.",
    icon: LockKeyhole
  },
  {
    title: "Habit Building",
    description: "Reinforce repeatable routines with streak-aware focus patterns and behavioral cues.",
    icon: Trophy
  },
  {
    title: "Productivity Analytics",
    description: "Inspect focus time, blocked attempts, completed sessions, and weekly progress signals.",
    icon: BarChart3
  },
  {
    title: "Scheduled Blocking",
    description: "Plan recurring protection for work hours, study windows, mornings, or evening wind-downs.",
    icon: CalendarClock
  },
  {
    title: "Strict Discipline Mode",
    description: "Use a stronger lock state when you need clear boundaries and serious follow-through.",
    icon: ShieldCheck
  }
];

export const trustBadges = [
  { label: "Privacy First", icon: ShieldCheck },
  { label: "No Tracking", icon: Activity },
  { label: "Local Data Only", icon: LockKeyhole },
  { label: "Chrome Compatible", icon: Gauge }
];

export const blogPosts = [
  {
    title: "Best Website Blockers for Productivity",
    category: "Website Blocking",
    readTime: "6 min read",
    description: "How to evaluate distraction blockers by privacy, scheduling, strict modes, and focus workflows."
  },
  {
    title: "How to Build Deep Work Habits",
    category: "Deep Work",
    readTime: "7 min read",
    description: "A practical habit system for longer attention spans, stronger work blocks, and cleaner routines."
  },
  {
    title: "Pomodoro Technique Guide",
    category: "Focus Systems",
    readTime: "5 min read",
    description: "Use focus cycles and scheduled breaks without turning your day into a timer obsession."
  },
  {
    title: "How to Stop Mindless Browsing",
    category: "Discipline",
    readTime: "6 min read",
    description: "Replace impulse loops with intentional browsing rules, friction, and better default environments."
  },
  {
    title: "Best Productivity Extensions in 2026",
    category: "Productivity Tools",
    readTime: "8 min read",
    description: "What to look for in extensions that support focus, privacy, and sustainable workflow design."
  },
  {
    title: "Deep Work Strategies for Students",
    category: "Study Focus",
    readTime: "6 min read",
    description: "Build study sessions that reduce digital noise and make academic work less scattered."
  },
  {
    title: "Productivity Tips for Developers",
    category: "Developer Focus",
    readTime: "7 min read",
    description: "Protect coding time with context shields, session planning, and cleaner task transitions."
  }
];

export const faqs = [
  {
    question: "Does Lion Gatekeeper track my data?",
    answer: "No. Lion Gatekeeper is designed around privacy-first productivity and keeps focus settings local whenever possible."
  },
  {
    question: "Can I block social media websites?",
    answer: "Yes. You can add social platforms, entertainment sites, news loops, and any custom domains that pull you away from work."
  },
  {
    question: "Does it work offline?",
    answer: "Core blocking and timer workflows are designed to work locally in the browser extension environment."
  },
  {
    question: "Is Lion Gatekeeper free?",
    answer: "The website presents the productivity platform and install path. Extension availability and version details are shown on the download page."
  },
  {
    question: "Can I create scheduled focus sessions?",
    answer: "Yes. Scheduled blocking helps you protect recurring work hours, study sessions, planning blocks, and deep work routines."
  },
  {
    question: "How does Lion Mode work?",
    answer: "When a blocked site is opened during protected time, Lion Mode replaces the distraction with a full-screen warning and focus prompt."
  },
  {
    question: "Is my browsing data stored?",
    answer: "Lion Gatekeeper is built to avoid collecting browsing histories. Blocklists and productivity preferences stay local by design."
  },
  {
    question: "Does it support Pomodoro mode?",
    answer: "Yes. Pomodoro mode supports timed work cycles, scheduled breaks, and repeatable focus sessions."
  }
];

export const engineItems = [
  { label: "Pomodoro timer", icon: AlarmClock },
  { label: "Focus cycles", icon: Flame },
  { label: "Scheduled breaks", icon: CalendarClock },
  { label: "Deep work sessions", icon: Target },
  { label: "Habit reinforcement", icon: Trophy },
  { label: "Focus tracking", icon: BarChart3 }
];
