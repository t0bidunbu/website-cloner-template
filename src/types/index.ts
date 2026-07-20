// Content structure interfaces for the t0bi.net site.

export interface SocialLink {
  label: string;
  href: string;
  icon: "x" | "github" | "linkedin" | "dailydev" | "discord" | "youtube";
}

export interface OverviewItem {
  icon: string; // lucide icon name or custom
  label: string;
  href?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string; // url
  featured?: boolean;
}

export interface ComponentItem {
  title: string;
  slug: string;
  icon?: string;
  isNew?: boolean;
}

export interface BlogPost {
  title: string;
  slug: string;
  date: string; // dd.mm.yyyy
  cover: string; // local /images/blog/*.webp
}

export interface StackGroup {
  index: string; // "01"
  label: string; // "Language"
  items: StackItem[];
}

export interface StackItem {
  name: string;
  icon?: string;
}

export interface ExperienceItem {
  company: string;
  logo?: string;
  location?: string;
  remote?: boolean;
  positions: ExperiencePosition[];
}

export interface ExperiencePosition {
  title: string;
  employmentType?: string; // Full-time / Part-time
  start: string;
  end: string; // "∞" for present
  duration?: string;
  description?: string[];
  skills?: string[];
}

export interface EducationItem {
  school: string;
  logo?: string;
  start: string;
  end: string;
  degree?: string;
  major?: string;
  tags?: string[];
}

export interface ProjectItem {
  title: string;
  logo?: string;
  period?: string;
  description?: string;
  href?: string;
}

export interface AwardItem {
  title: string;
  icon?: string;
  prize?: string;
  date: string;
  by?: string;
  href?: string;
}

export interface CertificationItem {
  title: string;
  icon?: string;
  issuer: string;
  date: string;
  href?: string;
}

export interface BookmarkItem {
  title: string;
  author?: string;
  type?: string;
  date: string;
  href?: string;
}

export interface InsightStat {
  label: string;
  value: string;
}

export interface Sponsor {
  name: string;
  subtitle?: string;
  href: string;
  logo?: string; // inline icon key
}
