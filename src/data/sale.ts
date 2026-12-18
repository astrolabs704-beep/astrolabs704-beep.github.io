import { apps } from './apps';

// End of January 31 in UTC. The same instant governs every campaign surface.
export const saleEnds = '2027-02-01T00:00:00Z';
export const saleDate = 'January 31, 2027 (UTC)';

const offers = [
  ['pagevale', 'PAGEVALE95', 15000],
  ['optic-canvas', 'OPTICCANVAS95', 15000],
  ['sound-warden', 'SOUNDWARDEN95', 5000],
  ['glowix', 'GLOWIX95', 5000],
  ['snap-deck-hq', 'SNAPDECK95', 5000],
  ['file-expiry', 'FILEEXPIRY95', 5000],
  ['donewiththis', 'DONEWITHTHIS95', 5000],
  ['tidy-valet', 'TIDYVALET95', 5000],
] as const;

export const deals = offers.map(([slug, code, capacity]) => {
  const app = apps.find(item => item.slug === slug) ?? {
    id: 6840287576,
    name: 'Optic Canvas',
    short: 'Convert, resize, compress and edit images on your device.',
    platforms: ['Mac', 'iPhone', 'iPad'],
    storeUrl: 'https://apps.apple.com/app/id6840287576',
  };
  const params = new URLSearchParams({ ctx: 'offercodes', id: String(app.id), code });
  return {
    ...app, code, capacity,
    platforms: slug === 'pagevale' ? ['Mac', 'iPhone', 'iPad'] : app.platforms,
    artwork: `/assets/sale/${slug}.webp`,
    claim: `https://apps.apple.com/redeem?${params}`,
  };
});

export const allocation = deals.reduce((total, deal) => total + deal.capacity, 0);
