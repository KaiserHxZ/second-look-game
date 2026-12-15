// levels.js — the four paintings, in hanging order. Difficulty rises:
// more differences, subtler changes, less time, fewer hints.
import { harbor } from './scene-harbor.js';
import { market } from './scene-market.js';
import { garden } from './scene-garden.js';
import { station } from './scene-station.js';

export const LEVELS = [harbor, market, garden, station];

export function rankTitle(totalScore, totalStars) {
  if (totalStars >= 12) return 'Eagle-Eyed Curator';
  if (totalStars >= 10) return 'Gallery Detective';
  if (totalStars >= 8) return 'Sharp-Eyed Visitor';
  if (totalStars >= 6) return 'Keen Observer';
  return 'Casual Glancer';
}
