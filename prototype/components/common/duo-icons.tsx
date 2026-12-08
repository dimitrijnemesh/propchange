/** v2 duo icons used on the home hero and header (paths from design-research/icons, 22% fill + 1.75 stroke). */
type P = { className?: string };
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const DuoSeatPlus = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M7 13V6.5A2.5 2.5 0 0 1 9.5 4h5A2.5 2.5 0 0 1 17 6.5V13z" fill="currentColor" fillOpacity=".22" stroke="none" />
    <path d="M7 13V6.5A2.5 2.5 0 0 1 9.5 4h5A2.5 2.5 0 0 1 17 6.5V13" />
    <path d="M4 12.5a1.75 1.75 0 0 1 3.5 0V14h9v-1.5a1.75 1.75 0 0 1 3.5 0V17a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17z" />
    <path d="M7 18.5v2M17 18.5v2" />
    <path d="M20 2v5M17.5 4.5h5" />
  </svg>
);
export const DuoSeat = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M7 13V6.5A2.5 2.5 0 0 1 9.5 4h5A2.5 2.5 0 0 1 17 6.5V13z" fill="currentColor" fillOpacity=".22" stroke="none" />
    <path d="M7 13V6.5A2.5 2.5 0 0 1 9.5 4h5A2.5 2.5 0 0 1 17 6.5V13" />
    <path d="M4 12.5a1.75 1.75 0 0 1 3.5 0V14h9v-1.5a1.75 1.75 0 0 1 3.5 0V17a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17z" />
    <path d="M7 18.5v2M17 18.5v2" />
  </svg>
);
export const DuoRefund = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M3.5 4v5h5" />
    <path d="M4.2 9A8.5 8.5 0 1 1 3.5 13" />
    <path d="M14.2 9.6a2.2 1.7 0 0 0-2.2-1.1h-.3a1.75 1.75 0 0 0 0 3.5h.6a1.75 1.75 0 0 1 0 3.5h-.3a2.2 1.7 0 0 1-2.2-1.1M12 7v1.5M12 15.5V17" />
  </svg>
);
export const DuoKept = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" fill="currentColor" fillOpacity=".22" stroke="none" />
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
    <path d="M8 12.2l2.7 2.6L16 9.5" />
  </svg>
);
export const DuoWallet = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M3 7.5h15.5A1.5 1.5 0 0 1 20 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A2.5 2.5 0 0 1 3 17.5z" fill="currentColor" fillOpacity=".22" stroke="none" />
    <path d="M19 7.5V5.5A1.5 1.5 0 0 0 17.5 4h-12A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5h-13" />
    <path d="M16 14h.01" />
  </svg>
);
