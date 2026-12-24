/**
 * NO TIME's social accounts as links (D218, D310): the links, names and logos live here, and the
 * footer (round icons) and Contact (buttons with a name) both draw them with this component. On
 * hover and keyboard focus each fills with its platform's own colour (owner's exception to the
 * palette, only here); the caller gives the look at rest with `className`.
 */
import "./social-links.css";
import { useTranslations } from "next-intl";
import { FacebookIcon, InstagramIcon } from "@/components/ui/icons";
import { contact } from "@/config/contact";
import { cn } from "@/lib/cn";

/** The accounts, in the order they are shown. */
const ACCOUNTS = [
  { key: "instagram", href: contact.instagram, Icon: InstagramIcon },
  { key: "facebook", href: contact.facebook, Icon: FacebookIcon },
] as const;

/**
 * One link per account, opening in a new tab. Every link is named "NO TIME on Instagram" and so
 * on; `withNames` also shows the platform's name beside its logo.
 */
export function SocialLinks({ className, withNames = false }: { className?: string; withNames?: boolean }) {
  const t = useTranslations("social");
  return ACCOUNTS.map(({ key, href, Icon }) => (
    <a key={key} href={href} target="_blank" rel="noopener" aria-label={t(`${key}.label`)} className={cn("soc", `soc-${key}`, className)}>
      <Icon />
      {withNames && <span>{t(`${key}.name`)}</span>}
    </a>
  ));
}
