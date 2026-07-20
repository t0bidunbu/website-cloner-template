import type { StackGroup } from "@/types";

export const stackGroups: StackGroup[] = [
  {
    index: "01",
    label: "Language",
    items: [{ name: "TypeScript" }, { name: "JavaScript" }, { name: "Python" }],
  },
  {
    index: "02",
    label: "Frontend",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui" },
      { name: "Radix UI" },
      { name: "Base UI" },
      { name: "Motion" },
      { name: "Expo" },
      { name: "TanStack" },
      { name: "MobX-State-Tree" },
    ],
  },
  {
    index: "03",
    label: "Backend & Database",
    items: [
      { name: "Node.js" },
      { name: "Bun" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "nginx" },
    ],
  },
  {
    index: "04",
    label: "Workflow & AI",
    items: [
      { name: "Cursor" },
      { name: "Claude" },
      { name: "Gemini" },
      { name: "ChatGPT" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Vercel" },
    ],
  },
  {
    index: "05",
    label: "Analytics",
    items: [{ name: "OpenPanel" }, { name: "PostHog" }],
  },
  {
    index: "06",
    label: "Design",
    items: [{ name: "Figma" }, { name: "Paper" }, { name: "Photoshop" }],
  },
];
