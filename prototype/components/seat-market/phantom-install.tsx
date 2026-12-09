"use client";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronRight } from "@/components/common/icons";
import { PcExternal, PcWallet } from "@/components/common/pc-icons";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const DOWNLOAD = "https://phantom.com/download";

/** Phantom universal link: opens `url` inside the Phantom app's own browser, where the wallet is available. */
export function phantomBrowseLink(url: string) {
  const origin = new URL(url).origin;
  return `https://phantom.app/ul/browse/${encodeURIComponent(url)}?ref=${encodeURIComponent(origin)}`;
}

function useDevice() {
  const [d, setD] = useState<{ mobile: boolean; url: string } | null>(null);
  useEffect(() => {
    const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
    // land straight on the devnet panel once the page opens in Phantom
    const u = new URL(window.location.href);
    u.hash = "devnet";
    setD({ mobile, url: u.toString() });
  }, []);
  return d;
}

function Qr({ value }: { value: string }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    QRCode.toDataURL(value, { margin: 1, width: 360, color: { dark: "#161C47", light: "#FFFFFF" } }).then(setSrc, () => setSrc(null));
  }, [value]);
  return (
    <div className="grid size-[168px] shrink-0 place-items-center rounded-[16px] bg-white p-2">
      {src ? <img src={src} alt="QR code: open this page in the Phantom app" className="size-full" /> : <span className="text-[12px] text-[#161C47]/60">QR…</span>}
    </div>
  );
}

function Option({
  href,
  title,
  desc,
  bg,
  icon,
}: {
  href: string;
  title: string;
  desc: string;
  bg: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-3.5 rounded-[20px] p-4 text-[#161C47] transition-transform active:scale-[0.99]"
      style={{ background: bg }}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-white/60">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold leading-5">{title}</span>
        <span className="mt-0.5 block text-[13px] leading-[18px] opacity-75">{desc}</span>
      </span>
      <ChevronRight className="size-5 opacity-60" />
    </a>
  );
}

/**
 * "Install Phantom" that actually helps: desktop → browser extension, or scan a QR to open this exact page
 * in the Phantom phone app; phone → open this page in the Phantom app (or get it from the store).
 */
export function PhantomInstall({ className, label = "Install Phantom" }: { className?: string; label?: string }) {
  const d = useDevice();
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[14px] font-semibold text-on-primary transition-colors hover:bg-primary-hover",
          className,
        )}
      >
        <PcWallet className="size-4" strokeWidth={1.75} /> {label}
      </DialogTrigger>
      <DialogContent title="Get Phantom" description="Pick how you want to test the devnet Seat." className="md:max-w-[480px]">
        <div className="grid gap-2.5 p-5 pt-2">
          {d?.mobile ? (
            <>
              <Option
                href={phantomBrowseLink(d.url)}
                title="Open this page in Phantom"
                desc="Have the app? This page opens inside Phantom, wallet ready."
                bg="#A6E3C8"
                icon={<PcExternal className="size-5" strokeWidth={1.75} />}
              />
              <Option href={DOWNLOAD} title="Get the Phantom app" desc="App Store or Google Play — then come back here." bg="#9FB0F2" icon={<PcWallet className="size-5" strokeWidth={1.75} />} />
            </>
          ) : (
            <>
              <Option
                href={DOWNLOAD}
                title="Browser extension"
                desc="Chrome, Brave, Firefox or Edge. Reload this page after installing."
                bg="#9FB0F2"
                icon={<PcWallet className="size-5" strokeWidth={1.75} />}
              />
              <div className="flex items-center gap-4 rounded-[20px] bg-[#C9BDF6] p-4 text-[#161C47]">
                {d ? <Qr value={phantomBrowseLink(d.url)} /> : <div className="size-[168px] shrink-0 rounded-[16px] bg-white/60" />}
                <div className="min-w-0">
                  <p className="text-[16px] font-semibold leading-5">Phantom on your phone?</p>
                  <p className="mt-1 text-[13px] leading-[18px] opacity-75">Scan with the phone camera — this page opens inside the Phantom app, wallet ready.</p>
                </div>
              </div>
            </>
          )}
          <p className="px-1 pt-1 text-[13px] leading-[18px] text-secondary">
            Then in Phantom: Settings → Developer Settings → <b className="font-semibold text-text">Testnet Mode</b> → <b className="font-semibold text-text">Solana Devnet</b>. Test money only.{" "}
            <a href={DOWNLOAD} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-semibold text-primary-text hover:underline dark:text-accent">
              phantom.com <ArrowUpRight className="size-3.5" />
            </a>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
