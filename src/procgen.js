// procedural island chain generator
// seed -> simplex noise grid -> threshold -> island features

import { mulberry32 } from './rng.js';
import { SimplexNoise } from './noise.js';

export function generateChain(seed, gridSize = 64) {
  const rng = mulberry32(seed);
  const noise = new SimplexNoise(rng);
  const islands = [];

  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      const elevation = noise.octaved(x, y, 4, 0.5);
      if (elevation > 0.42) {
        islands.push({
          x, y, elevation,
          features: pickFeatures(rng, elevation),
        });
      }
    }
  }

  return islands;
}

function pickFeatures(rng, elevation) {
  const r = rng();
  if (elevation > 0.7 && r < 0.3) return ['tower'];
  if (r < 0.15) return ['ruins'];
  if (r < 0.3) return ['radio_station'];
  return [];
}

// TODO: investigate seed-independent recurrence at (414, 827)
