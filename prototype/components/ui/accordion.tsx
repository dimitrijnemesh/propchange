"use client";
import * as A from "@radix-ui/react-accordion";
import { ChevronDown, Plus } from "@/components/common/icons";

/** `plain` (v2 home FAQ): no card — questions on hairlines with an accent "+", as in the mock. */
export function Accordion({ items, plain }: { items: { q: string; a: React.ReactNode }[]; plain?: boolean }) {
  if (plain)
    return (
      <A.Root type="single" collapsible className="border-t border-border">
        {items.map((it, i) => (
          <A.Item key={i} value={`i${i}`} className="border-b border-border">
            <A.Header>
              <A.Trigger className="group flex w-full items-center justify-between gap-4 py-[22px] text-left text-[17px] font-semibold md:text-[19px]">
                {it.q}
                <Plus className="size-5 shrink-0 text-primary-text transition-transform duration-200 group-data-[state=open]:rotate-45 dark:text-accent" strokeWidth={1.75} />
              </A.Trigger>
            </A.Header>
            <A.Content className="pb-6 pr-10 text-[15px] leading-[1.55] text-secondary">{it.a}</A.Content>
          </A.Item>
        ))}
      </A.Root>
    );
  return (
    <A.Root type="single" collapsible className="divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-surface">
      {items.map((it, i) => (
        <A.Item key={i} value={`i${i}`}>
          <A.Header>
            <A.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold hover:bg-bg-subtle">
              {it.q}
              <ChevronDown
                className="size-5 shrink-0 text-tertiary transition-transform duration-200 group-data-[state=open]:rotate-180"
                strokeWidth={1.75}
              />
            </A.Trigger>
          </A.Header>
          <A.Content className="px-5 pb-5 text-secondary">{it.a}</A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
