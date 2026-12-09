import config from "./devnet-config.json";

/** The one strategy whose Seat is a real token on Solana devnet (client-safe, no secrets). */
export const DEVNET_SEAT_SLUG: string = config.seat.slug;
export const DEVNET_SEAT_SYMBOL: string = config.seat.symbol;
export const DEVNET_SEAT_MINT: string = config.seat.mint;
export const isDevnetSeat = (slug: string) => slug === DEVNET_SEAT_SLUG;
/** Where "Take a Seat" goes for the devnet strategy: the guide + live panel on its Seat page. */
export const devnetSeatHref = (anchor: "devnet-guide" | "devnet" = "devnet-guide") => `/seats/${DEVNET_SEAT_SLUG}#${anchor}`;
