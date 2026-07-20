import type {
  AwardItem,
  BookmarkItem,
  CertificationItem,
  ProjectItem,
  Sponsor,
  Testimonial,
} from "@/types";

export const projects: ProjectItem[] = [
  {
    title: "Yakreiter",
    href: "https://yakreiter.net",
  },
  {
    title: "Nextcloud",
    href: "https://next.yakreiter.net",
  },
  {
    title: "Yakreiter Radio",
    href: "https://musik.yakreiter.net",
  },
  {
    title: "Open Source Social Network",
    href: "https://ossn.yakreiter.net",
  },
  {
    title: "bibabook",
    href: "https://bibabook.de",
  },
  {
    title: "sDROID",
    href: "https://sdroid.de",
  },
  {
    title: "3D cell simulation",
    href: "https://sim.t0bi.net",
  },
  {
    title: "black canvas",
    href: "https://board.t0bi.net",
  },
  {
    title: "icon cloud",
    href: "https://icon.t0bi.net",
  },
  {
    title: "deep meditation",
    href: "https://meditation.t0bi.net",
  },
];
export const projectsCount = 10;

export const awards: AwardItem[] = [];
export const awardsCount = 0;

export const certifications: CertificationItem[] = [];
export const certificationsCount = 0;

export const bookmarks: BookmarkItem[] = [
  { title: "Interactive SVG Animations", author: "Nanda Syahrasyad", type: "Course", date: "03.07.2026" },
  { title: "Interface Craft", author: "Josh Puckett", type: "Course", date: "20.06.2026" },
  { title: "Interfaces", author: "Jakub Krehel", type: "Course", date: "20.06.2026" },
  { title: "Design Engineer Principles", author: "Vercel", type: "Reference", date: "20.06.2026" },
  { title: "Making Software", author: "Dan Hollick", type: "Book", date: "08.06.2026" },
  { title: "A Clock That Doesn't Snap", author: "Ethan Niser", type: "Article", date: "07.06.2026" },
];
export const bookmarksCount = 22;

export const testimonials: Testimonial[] = [];

export const sponsors: Sponsor[] = [
  { name: "yakreiter.net", href: "https://yakreiter.net" },
  { name: "luplan.de", href: "https://luplan.de" },
  { name: "sDROID", href: "https://sdroid.de" },
  { name: "Luplan Chat", href: "https://chat.luplan.de" },
];
