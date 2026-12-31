import { apps } from './apps';

export const saleStarts = '2027-01-01T00:00:00+05:30';
export const saleEnds = '2027-02-28T00:00:00-08:00';
export const saleName = 'AstroLabs New Year Giveaway & Sale 2027';
export const saleEndLabel = 'February 28, 2027 at 12:00 AM Pacific Time';

export type OfferStatus = 'Upcoming' | 'Available' | 'Fully Claimed' | 'Expired';
// Change the last two fields to update free and paid availability independently.
const rows: [string, string, string, number, string, OfferStatus, OfferStatus][] = [
  ['sound-warden', 'SOUNDWARDEN100', 'SOUNDWARDEN95', 10000, 'Automatically switch audio devices based on the applications you use. Create rules for headphones, speakers, meetings and music.', 'Available', 'Available'],
  ['glowix', 'GLOWIX100', 'GLOWIX95', 10000, 'Keep your Mac and display awake during presentations, downloads, meetings and extended reading sessions using convenient menu bar controls.', 'Available', 'Available'],
  ['snap-deck-hq', 'SNAPDECK100', 'SNAPDECKHQ95', 10000, 'A keyboard-driven command palette for launching applications, finding files, searching clipboard history, performing calculations and running text commands.', 'Available', 'Available'],
  ['file-expiry', 'FILEEXPIRY100', 'FILEEXPIRY95', 10000, 'Give temporary files an expiration date. Schedule individual files or batches to move safely to the Trash when they are no longer needed.', 'Available', 'Available'],
  ['donewiththis', 'DONEWITHTHIS100', 'DONEWITHTHIS95', 10000, 'Identify leftover installers, extracted archives, duplicate downloads and files that may have finished their purpose. Review them before cleanup.', 'Available', 'Available'],
  ['tidy-valet', 'TIDYVALET100', 'TIDYVALET95', 10000, 'Organize your Downloads folder using customizable file sorting rules, duplicate detection and previews before moving files.', 'Available', 'Available'],
  ['pagevale', 'PAGEVALE100', 'PAGEVALE95', 25000, 'A complete on-device PDF toolkit for merging, splitting, compressing, converting and organizing PDF documents without uploading files.', 'Available', 'Available'],
  ['optic-canvas', 'OPTICCANVAS100', 'OPTICCANVAS95', 25000, 'An on-device image toolkit for converting, resizing, compressing, cropping, watermarking and batch processing images.', 'Available', 'Available'],
];

export const deals = rows.map(([slug, free, paid, paidLimit, description, freeStatus, paidStatus]) => {
  const app = apps.find(item => item.slug === slug);
  if (!app) throw new Error(`Unknown campaign app: ${slug}`);
  function offer(kind: 'free' | 'paid', code: string, limit: number, status: OfferStatus) {
    const query = new URLSearchParams({ ctx: 'offercodes', id: String(app!.id), code });
    return { kind, code, limit, status, url: `https://apps.apple.com/redeem?${query}` };
  }
  return {
    ...app, description,
    saleScreenshot: ["pagevale", "optic-canvas"].includes(slug) ? `/assets/sale/${slug}-mac.jpg` : app.screenshots[0],
    platforms: ['pagevale', 'optic-canvas'].includes(slug) ? ['macOS', 'iPhone', 'iPad'] : ['macOS'],
    offers: [offer('free', free, 1000, freeStatus), offer('paid', paid, paidLimit, paidStatus)],
  };
});
export const freeTotal = deals.reduce((total, deal) => total + deal.offers[0].limit, 0);
export const paidTotal = deals.reduce((total, deal) => total + deal.offers[1].limit, 0);
