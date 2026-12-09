"use client";
import * as D from "@radix-ui/react-dialog";
import { ChevronDown, ChevronRight, Menu } from "@/components/common/icons";
import { PcDevnet, PcSeat, PcStrategies } from "@/components/common/pc-icons";
import { NAV_GROUPS, NavIcon, NavItemRow } from "./nav-menu";
import type { MessageKey } from "@/lib/i18n/messages";
import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/common";
import { SocialLinks } from "@/components/common/social-links";
import { buttonVariants } from "@/components/ui/button";
import { SheetContent } from "@/components/ui/dialog";
import { SITE_NAV } from "@/lib/site-nav";
import { cn } from "@/lib/utils";
import { useT } from "./i18n-provider";
import { LanguageSwitcher } from "./language-switcher";
import { CurrencySwitcher } from "./currency";
import { ACCOUNT_LINKS, DEMO_USER } from "./account-menu";
import { useApp } from "./providers";
import { ThemeToggle } from "./theme-toggle";

/**
 * Burger menu, on every screen size (Binance-style). Desktop: everything that isn't in the
 * navbar (Learn, Traders, Support, Company, Community). Mobile: the navbar items and account
 * links too, so the phone menu holds the whole site.
 */
export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const app = useApp();
  const t = useT();
  const close = () => setOpen(false);
  const item = "flex h-11 items-center justify-between rounded-2xl px-3 text-[15px] font-medium text-secondary transition-colors hover:bg-bg-subtle hover:text-text";

  return (
    <D.Root open={open} onOpenChange={setOpen}>
      <D.Trigger
        aria-label="Open menu"
        className="inline-flex size-9 items-center justify-center rounded-full text-text hover:bg-bg-muted dark:text-white dark:hover:bg-white/10"
      >
        <Menu className="size-5" strokeWidth={1.75} />
      </D.Trigger>
      <SheetContent title={t("nav.menu")} className="max-w-[420px] font-sans">
        <div className="scroll-thin flex-1 overflow-y-auto px-3 pb-6 pt-3">
          {/* account summary / auth — mobile only (desktop has them in the navbar) */}
          <div className="lg:hidden">
            {app.loggedIn ? (
              <Link href="/app" onClick={close} className="flex items-center gap-3 rounded-[20px] border border-border bg-bg-subtle p-3">
                <Avatar name={DEMO_USER.name} size={40} />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold text-text">{DEMO_USER.name}</div>
                  <div className="tnum text-[12px] text-tertiary">
                    {t("acct.id")}: {DEMO_USER.id}
                  </div>
                </div>
                <ChevronRight className="size-4 text-tertiary" />
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/login" onClick={close} className={buttonVariants({ variant: "outline" })}>
                  {t("nav.login")}
                </Link>
                <Link href="/signup" onClick={close} className={buttonVariants({ variant: "primary" })}>
                  {t("nav.signup")}
                </Link>
              </div>
            )}
          </div>

          {/* the core product: two big colour cards (same pastels as the devnet guide) */}
          <div className="mt-4 grid grid-cols-2 gap-2 lg:hidden">
            {[
              { href: "/seats", label: t("nav.seatMarket"), desc: t("menu.seatMarketDesc"), Icon: PcSeat, bg: "#9FB0F2" },
              { href: "/strategies", label: t("nav.strategies"), desc: t("menu.strategiesDesc"), Icon: PcStrategies, bg: "#C9BDF6" },
            ].map(({ href, label, desc, Icon, bg }) => (
              <Link key={href} href={href} onClick={close} className="flex flex-col gap-3 rounded-[20px] p-4 text-[#161C47] transition-transform active:scale-[0.98]" style={{ background: bg }}>
                <span className="grid size-10 place-items-center rounded-[12px] bg-white/60">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-[16px] font-semibold leading-5">{label}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-4 opacity-75">{desc}</span>
                </span>
              </Link>
            ))}
          </div>
          <Link
            href="/seats/alt-momentum-x#devnet-guide"
            onClick={close}
            className="group/item mt-2 flex items-center gap-3 rounded-[20px] border border-up/30 bg-up/10 p-3 lg:hidden"
          >
            <NavIcon icon={PcDevnet} live />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-text">Try it on Solana devnet</span>
              <span className="block text-[12.5px] text-tertiary">A real Seat token · test USDC · 2 min</span>
            </span>
            <ChevronRight className="size-4 text-tertiary" />
          </Link>

          {/* same groups and icons as the desktop header dropdowns — accordion, one open at a time */}
          <div className="mt-4 lg:hidden">
            {NAV_GROUPS.map((g) => {
              const on = section === g.label;
              return (
                <section key={g.label} className="border-b border-border last:border-b-0">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setSection(on ? null : g.label)}
                    className="flex h-14 w-full items-center justify-between px-3 text-[17px] font-semibold text-text"
                  >
                    {g.label}
                    <ChevronDown className={cn("size-5 text-tertiary transition-transform duration-200", on && "rotate-180")} />
                  </button>
                  {on ? (
                    <div className="nav-swap pb-3">
                      {g.items.filter((it) => !it.live).map((it) => (
                        <NavItemRow key={it.href + it.title} it={it} onNavigate={close} />
                      ))}
                    </div>
                  ) : null}
                </section>
              );
            })}
          </div>

          {SITE_NAV.filter((sec) => sec.title === "menu.support" || sec.title === "menu.company").map((sec) => (
            <section key={sec.title} className="mt-6">
              <h3 className="px-3 pb-1 font-mono text-[12px] uppercase tracking-[0.08em] text-tertiary">{t(sec.title)}</h3>
              <ul>
                {sec.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className={item}>
                      {t(l.label)}
                      <ChevronRight className="size-3.5 opacity-40" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {app.loggedIn ? (
            <section className="mt-5 lg:hidden">
              <h3 className="px-3 pb-1 font-mono text-[12px] uppercase tracking-[0.08em] text-tertiary">{t("menu.account")}</h3>
              <ul>
                {ACCOUNT_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className={cn(item, "justify-start gap-2.5")}>
                      <l.icon className="size-5 text-primary-text dark:text-accent" strokeWidth={1.75} />
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-5">
            <h3 className="px-3 pb-2 font-mono text-[12px] uppercase tracking-[0.08em] text-tertiary">{t("menu.community")}</h3>
            <SocialLinks size="sm" className="px-3" onNavigate={close} />
          </section>

          <section className="mt-6 space-y-2">
            <h3 className="px-3 font-mono text-[12px] uppercase tracking-[0.08em] text-tertiary">{t("menu.preferences")}</h3>
            <div className="flex items-center justify-between rounded-2xl bg-bg-subtle px-4 py-2.5">
              <span className="text-[14px] text-secondary">{t("nav.language")}</span>
              <LanguageSwitcher full />
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-bg-subtle px-4 py-2.5">
              <span className="text-[14px] text-secondary">Currency</span>
              <CurrencySwitcher className="text-text dark:text-text dark:hover:bg-bg-muted" />
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-bg-subtle px-4 py-2.5">
              <span className="text-[14px] text-secondary">{t("nav.theme")}</span>
              <ThemeToggle />
            </div>
          </section>
        </div>
      </SheetContent>
    </D.Root>
  );
}
