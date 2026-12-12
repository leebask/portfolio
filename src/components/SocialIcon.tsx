import { Link2 } from "lucide-react";
import { FacebookIcon, GitHubIcon, LinkedInIcon, YouTubeIcon } from "./BrandIcons";

const map = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Facebook: FacebookIcon, YouTube: YouTubeIcon };

export function SocialIcon({ label, className }: { label: string; className?: string }) {
  const Icon = map[label as keyof typeof map];
  return Icon ? <Icon className={className} /> : <Link2 className={className} />;
}
