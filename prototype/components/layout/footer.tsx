import Link from "next/link";
import { SolanaBadge } from "@/components/common/solana-mark";
import { getT } from "@/lib/i18n/server";
import { SOCIALS } from "@/lib/site-nav";
import { Logo } from "./logo";

/** v2 footer (mock home.html): one row — logo · key links · socials; a quiet legal line under it. */
const LINKS = [
  { href: "/strategies", label: "Strategies" },
  { href: "/seats", label: "Seats" },
  { href: "/traders", label: "Traders" },
  { href: "/how-it-works", label: "Learn" },
  { href: "/fees", label: "Fees" },
  { href: "/status", label: "Status" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/privacy", label: "Privacy" },
];

export async function Footer() {
  const t = await getT();
  const socials = SOCIALS.filter((s) => s.key === "x" || s.key === "telegram");
  return (
    <footer className="mt-[110px] border-t border-border">
      <div className="container-market flex flex-col gap-6 pb-6 pt-12 md:pt-[70px] lg:!px-20 xl:flex-row xl:items-center xl:justify-between">
        <Logo onBlue />
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-1 gap-y-2 text-[14px] text-secondary">
          {LINKS.map((l, i) => (
            <span key={l.href} className="inline-flex items-center gap-1">
              {i > 0 ? <span aria-hidden className="text-tertiary">·</span> : null}
              <Link href={l.href} className="px-1 transition-colors hover:text-text">
                {l.label}
              </Link>
            </span>
          ))}
        </nav>
        <div className="flex items-center gap-1 text-[14px] text-secondary">
          {socials.map((s, i) => (
            <span key={s.key} className="inline-flex items-center gap-1">
              {i > 0 ? <span aria-hidden className="text-tertiary">·</span> : null}
              <a href={s.url} target="_blank" rel="noreferrer" className="px-1 transition-colors hover:text-text">
                {s.key === "x" ? "X" : s.name}
              </a>
            </span>
          ))}
        </div>
      </div>
      <div className="container-market flex flex-col gap-3 pb-14 pt-4 text-[12px] text-tertiary lg:!px-20 md:flex-row md:items-center">
        <span>© 2026 PropChange</span>
        <SolanaBadge label="Built on Solana" />
        <p className="md:ml-auto md:max-w-[640px] md:text-right">{t("footer.disclaimer")}</p>
      </div>
    </footer>
  );
}
