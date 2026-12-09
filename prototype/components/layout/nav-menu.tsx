"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  PcDevnet,
  PcDrawdown,
  PcFees,
  PcFollowers,
  PcHelp,
  PcList,
  PcSeat,
  PcSeatContract,
  PcSeatPlus,
  PcStrategies,
  PcTopKept,
  PcTradeKey,
  PcTrader,
  PcWaitlist,
} from "@/components/common/pc-icons";
import { cn } from "@/lib/utils";

type Item = { href: string; title: string; desc: string; icon: React.ElementType; live?: boolean };
export type NavGroup = { label: string; href?: string; icon?: React.ElementType; items: Item[] };

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Strategies",
    href: "/strategies",
    items: [
      { href: "/strategies", title: "All strategies", desc: "Every verified strategy, ranked by kept contracts", icon: PcStrategies },
      { href: "/strategies?sort=compliance&view=leaderboard", title: "Leaderboard", desc: "Traders who keep their rules, epoch after epoch", icon: PcTopKept },
      { href: "/strategies?state=rookie", title: "Rookies", desc: "New traders building their track record", icon: PcTrader },
      { href: "/strategies?maxDd=10", title: "Low drawdown", desc: "Calm strategies with max drawdown under 10%", icon: PcDrawdown },
    ],
  },
  {
    label: "Seats",
    href: "/seats",
    items: [
      { href: "/seats", title: "Seat Market", desc: "Buy and sell Seats from current holders", icon: PcSeat },
      { href: "/seats/alt-momentum-x#devnet-guide", title: "Try it on devnet", desc: "A real Seat token on Solana devnet — test USDC, 2 minutes", icon: PcDevnet, live: true },
      { href: "/strategies?avail=free", title: "Free seats", desc: "Strategies with seats available today", icon: PcSeatPlus },
      { href: "/strategies?avail=waitlist", title: "Waitlists", desc: "Full strategies — queue for the next free seat", icon: PcWaitlist },
    ],
  },
  {
    label: "Traders",
    href: "/traders",
    items: [
      { href: "/traders", title: "All traders", desc: "Verified traders ranked by Epochs kept", icon: PcFollowers },
      { href: "/strategies?sort=compliance&view=leaderboard", title: "Leaderboard", desc: "Who keeps their rules, epoch after epoch", icon: PcTopKept },
      { href: "/signup?role=trader", title: "Become a trader", desc: "Publish a strategy and sell Seats to your followers", icon: PcTradeKey },
    ],
  },
  {
    label: "Learn",
    items: [
      { href: "/how-it-works", title: "How it works", desc: "Seats, contracts, escrow and refunds in 2 minutes", icon: PcSeatContract },
      { href: "/fees", title: "Fees", desc: "What you pay and how the fee is split", icon: PcFees },
      { href: "/faq", title: "FAQ", desc: "Answers to the most common questions", icon: PcHelp },
      { href: "/glossary", title: "Glossary", desc: "Every term on the platform, explained", icon: PcList },
    ],
  },
];

/** Icon tile shared by the header dropdowns and the burger menu (v2: rounded square, accent tint, duo icon). */
export function NavIcon({ icon: Icon, live, className }: { icon: React.ElementType; live?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px] transition-colors",
        live ? "bg-up/15 text-up" : "bg-[rgba(110,130,240,0.12)] text-primary-text dark:bg-[rgba(159,176,242,0.12)] dark:text-accent",
        "group-hover/item:bg-primary group-hover/item:text-on-primary",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}

export function NavItemRow({ it, onNavigate, delay }: { it: Item; onNavigate?: () => void; delay?: number }) {
  return (
    <Link
      href={it.href}
      onClick={onNavigate}
      style={delay != null ? { animationDelay: `${delay}ms` } : undefined}
      className={cn(
        "group/item flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:outline-none",
        delay != null && "nav-pop-item",
      )}
    >
      <NavIcon icon={it.icon} live={it.live} />
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-[15px] font-semibold text-text">
          {it.title}
          {it.live ? <i className="size-1.5 rounded-full bg-up" aria-hidden /> : null}
        </span>
        <span className="mt-0.5 block text-[13px] leading-[18px] text-tertiary">{it.desc}</span>
      </span>
    </Link>
  );
}

/**
 * Header dropdowns (WhiteBIT-style): ONE open state for the whole bar, so moving fast from
 * "Strategies" to "Seats" swaps the panel instantly instead of stacking two lists on top of each other.
 */
export function NavMenuBar({ isActive }: { isActive: (href: string) => boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  // the panel "pops" only when the bar opens from closed; switching between items just swaps the content
  const [fresh, setFresh] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  useEffect(() => clear, []);
  const show = (i: number) => {
    clear();
    setFresh(open === null);
    setOpen(i);
  };
  const hide = (delay = 160) => {
    clear();
    timer.current = setTimeout(() => setOpen(null), delay);
  };

  return (
    <div
      className="contents"
      onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
    >
      {NAV_GROUPS.map((group, gi) => {
        const active = group.items.some((it) => isActive(it.href));
        const isOpen = open === gi;
        const triggerCls = cn(
          "group relative flex items-center whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-normal outline-none transition-colors",
          active || isOpen ? "bg-[rgba(234,237,255,0.09)] text-text" : "text-secondary hover:text-text",
        );
        return (
          <div
            key={group.label}
            className="relative"
            onPointerEnter={(e) => e.pointerType === "mouse" && show(gi)}
            onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
            onFocus={() => show(gi)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && hide(0)}
          >
            {group.href ? (
              <Link href={group.href} className={triggerCls} aria-expanded={isOpen} onClick={() => setOpen(null)}>
                {group.label}
              </Link>
            ) : (
              <button type="button" className={triggerCls} aria-expanded={isOpen} onClick={() => (isOpen ? setOpen(null) : show(gi))}>
                {group.label}
              </button>
            )}
            {isOpen ? (
              <div className="absolute left-0 top-full z-50 pt-3">
                <div className={cn("w-[400px] rounded-[20px] border border-border bg-surface p-2 shadow-lg", fresh && "nav-pop")}>
                  {group.items.map((it, i) => (
                    <NavItemRow key={it.href + it.title} it={it} onNavigate={() => setOpen(null)} delay={fresh ? 40 + i * 35 : undefined} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
