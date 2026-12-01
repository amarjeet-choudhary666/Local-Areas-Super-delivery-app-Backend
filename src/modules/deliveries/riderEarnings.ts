export const RIDER_EARNINGS_RATE_BPS = 500;

export function calculateRiderEarningsPaise(itemSubtotalPaise: number) {
  return Math.round((itemSubtotalPaise * RIDER_EARNINGS_RATE_BPS) / 10_000);
}
