import { createLucideIcon } from "lucide-react";

/**
 * Simplified monochrome social glyphs in the Lucide line style (lucide-react 1.x ships no
 * brand icons). Recognisable silhouettes, not official artwork.
 */
export const XIcon = createLucideIcon("x-social", [
  ["path", { d: "M4.5 4h4l11 16h-4z", key: "a" }],
  ["path", { d: "M19.5 4l-6.1 6.9M4.5 20l6.1-6.9", key: "b" }],
]);



export const InstagramIcon = createLucideIcon("instagram-social", [
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "5", key: "a" }],
  ["circle", { cx: "12", cy: "12", r: "4", key: "b" }],
  ["circle", { cx: "17.3", cy: "6.7", r: ".6", fill: "currentColor", key: "c" }],
]);

/** Paper-plane glyph for Telegram, same line style. */
export const TelegramIcon = createLucideIcon("telegram-social", [
  ["path", { d: "M21 4.5 2.8 11.4c-.8.3-.8 1.4 0 1.6l4.6 1.5 1.8 5.4c.2.7 1.1.9 1.6.3l2.6-2.7 4.6 3.4c.6.4 1.4.1 1.6-.6L22.3 5.8c.2-.9-.6-1.6-1.3-1.3z", key: "a" }],
  ["path", { d: "m7.4 14.5 10-7.2-6.6 7.7", key: "b" }],
]);
