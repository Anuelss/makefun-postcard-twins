// The three postcards, easiest first. Each level pairs a scene painter
// with its difference list and a time budget that tightens as counts grow.
import { drawHarbor, HARBOR_DIFFERENCES } from './scene-harbor.js';
import { drawMarket, MARKET_DIFFERENCES } from './scene-market.js';
import { drawGarden, GARDEN_DIFFERENCES } from './scene-garden.js';

export const LEVELS = [
  {
    id: 'harbor',
    title: 'Harbor Dusk',
    draw: drawHarbor,
    differences: HARBOR_DIFFERENCES,
    seconds: 180,
    intro: 'Ten changes hide in the harbor. Click either postcard.',
  },
  {
    id: 'market',
    title: 'Lantern Market',
    draw: drawMarket,
    differences: MARKET_DIFFERENCES,
    seconds: 240,
    intro: 'Twelve changes in the market crowd. Watch the small things.',
  },
  {
    id: 'garden',
    title: 'Observatory Garden',
    draw: drawGarden,
    differences: GARDEN_DIFFERENCES,
    seconds: 300,
    intro: 'Fourteen changes under the stars. Some are barely a whisper.',
  },
];

export const WRONG_CLICK_SECONDS = 5;
export const HINT_SECONDS = 15;
export const FIND_POINTS = 100;
export const STREAK_BONUS = 25;
export const TIME_BONUS_PER_SECOND = 2;

// Stars for a finished postcard: speed and a clean hunt both count.
export function starsFor(mistakes, secondsLeft, secondsTotal) {
  const timeShare = secondsTotal > 0 ? secondsLeft / secondsTotal : 0;
  if (mistakes === 0 && timeShare > 0.35) return 3;
  if (mistakes <= 3 && timeShare > 0.15) return 2;
  return 1;
}
