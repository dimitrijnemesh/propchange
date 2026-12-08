import { Check } from "@/components/common/icons";
import Image from "next/image";
import Link from "next/link";
import { Logo, LogoMark } from "@/components/layout/logo";

const POINTS = ["Copy verified traders in your own account", "Seat fee held in escrow on Solana", "Rules broken — your fee comes back"];

/**
 * Auth pages, v2: the home hero as a panel on the left (glow, floor grid, lowercase headline, periwinkle seat) and
 * the form card on the right. Phones get the form only.
 */
export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-[1100px] items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
      {/* v2: the home hero in a panel — mock glow + screen-blended floor grid, lowercase display headline, periwinkle seat */}
      <aside className="relative hidden overflow-hidden rounded-[28px] border border-border bg-[radial-gradient(70%_60%_at_70%_70%,#1b2366_0%,#07081a_70%)] p-10 text-[#EAEDFF] lg:flex lg:flex-col">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[url(/brand/v2/floor-grid.svg)] bg-cover bg-bottom opacity-55 mix-blend-screen" />
        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-2 font-display text-[22px] font-semibold tracking-[-0.5px]">
            <LogoMark size={22} white />
            PropChange
          </Link>
          <p className="mt-10 flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#9FB0F2]">
            <i className="size-2 rounded-full bg-[#3DDC97] shadow-[0_0_0_4px_rgba(61,220,151,0.18)]" /> Live on Solana devnet
          </p>
          <h2 className="mt-4 font-display text-[56px] font-semibold leading-[0.95] tracking-[-1.5px]">
            take a seat.
            <br />
            <span className="text-[#9FB0F2]">copy. earn.</span>
          </h2>
          <ul className="mt-8 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] text-[#9BA2C7]">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-[8px] bg-[rgba(159,176,242,0.14)] text-[#9FB0F2]">
                  <Check className="size-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden className="relative mt-auto aspect-square w-[72%] self-end">
          <Image src="/brand/v2/seat-3d-periwinkle.png" alt="" fill priority sizes="380px" className="hero-seat object-contain drop-shadow-[0_40px_60px_rgba(30,45,170,0.55)]" />
        </div>
      </aside>

      <div className="flex flex-col items-center">
        <Logo className="mb-8 lg:hidden" />
        <div className="w-full rounded-[28px] border border-border bg-surface p-6 md:p-9">
          <h1 className="font-display text-[32px] font-semibold leading-[1.05] md:text-[40px]">{title}</h1>
          <p className="mb-7 mt-2 text-[15px] text-secondary">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
