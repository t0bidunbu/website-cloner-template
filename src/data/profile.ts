import type { OverviewItem, SocialLink } from "@/types";

export const profile = {
  name: "Tobias Laudenklos",
  displayNickname: "t0bi",
  title: "Developer / Administrator / CTA",
  avatar: {
    lightOff: "/portfolio/images/t0birembg.v2.png",
    lightOn: "/portfolio/images/t0bilogoa.v2.png",
    darkOff: "/portfolio/images/t0birembg.v2.png",
    darkOn: "/portfolio/images/t0bilogoa.v2.png",
  },
  timezone: "Europe/Berlin",
};

export const overviewLeft: OverviewItem[] = [
  { icon: "code", label: "CTA @Yakreiter Kollektiv" },
  { icon: "map-pin", label: "Weinheim, Germany" },
  { icon: "phone", label: "on request" },
];

export const overviewRight: OverviewItem[] = [
  { icon: "clock", label: "" }, // live clock — rendered dynamically
  { icon: "mail", label: "on request" },
];

export const socialLinks: SocialLink[] = [
  { label: "X", href: "https://x.com/LaudeTobi", icon: "x" },
  { label: "GitHub", href: "https://github.com/t0bidunbu", icon: "github" },
  { label: "daily.dev", href: "https://daily.dev/t0bi", icon: "dailydev" },
  {
    label: "Discord",
    href: "https://discord.com/users/1524421747204558861",
    icon: "discord",
  },
  { label: "YouTube", href: "https://www.youtube.com/@dunkelt0bibunt", icon: "youtube" },
];

export const githubRepo = "https://github.com/t0bidunbu";
