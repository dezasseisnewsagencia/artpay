export const PLATFORM_COMMISSION = 0.25;
export const ARTIST_COMMISSION = 0.75;

export function calculateSplit(price: number) {
  const artistAmount = price * ARTIST_COMMISSION;
  const platformAmount = price * PLATFORM_COMMISSION;

  return {
    artistAmount,
    platformAmount,
  };
}