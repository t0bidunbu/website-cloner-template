import {
  DailyDevIcon,
  DiscordIcon,
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/icons";
import { Panel } from "@/components/common/panel";
import { socialLinks } from "@/data/profile";
import type { SocialLink } from "@/types";

const ICONS: Record<SocialLink["icon"], React.ComponentType<{ className?: string }>> = {
  x: XIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  dailydev: DailyDevIcon,
  discord: DiscordIcon,
  youtube: YouTubeIcon,
};

export function SocialLinks() {
  return (
    <Panel>
      <h2 className="sr-only">Social Links</h2>
      <div className="flex flex-wrap">
        {socialLinks.map((link) => {
          const Icon = ICONS[link.icon];
          return (
            <a
              key={link.icon}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={link.label}
              title={link.label}
              className="flex size-10 items-center justify-center border-r border-line text-muted-foreground transition-colors first:border-l hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-5" />
            </a>
          );
        })}
      </div>
    </Panel>
  );
}
