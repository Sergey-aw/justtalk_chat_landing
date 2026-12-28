/**
 * New Year offer shown on `/go`: a first year of Premium at 70% off for new
 * subscribers, on iPhone (App Store) and on the web (Stripe).
 *
 * Checked in Stripe on 28 December 2026: $59.99 the first year, then $199.99
 * a year. The web charges these
 * US dollars everywhere. The App Store has the same prices in the US and its
 * own in other countries.
 */
export const OFFER_PERCENT = 70;
export const OFFER_PRICE = "$59.99";
export const REGULAR_PRICE = "$199.99";

/**
 * The last day is January 31. The page stops at midnight UTC, a little before
 * either store does, so it never promises a deal that is over.
 */
const OFFER_ENDS_AT = Date.UTC(2027, 1, 1);

export function isNewYearOfferLive(now: number = Date.now()): boolean {
  return now < OFFER_ENDS_AT;
}
