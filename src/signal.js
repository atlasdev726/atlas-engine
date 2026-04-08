// signal carrier + tuning model
// computes signal strength based on distance + freq delta + line of sight

export function computeSignalStrength(player, station) {
  const distance = vec.distance(player.pos, station.pos);
  const freqDelta = Math.abs(player.dial - station.freq);
  const lineOfSight = computeLineOfSight(player, station);

  const distanceFactor = Math.exp(-distance / station.range);
  const tuningFactor = Math.exp(-freqDelta * freqDelta * 4);

  return distanceFactor * tuningFactor * lineOfSight;
}

// stub
function computeLineOfSight() { return 1.0; }
const vec = { distance: (a, b) => Math.hypot(a.x - b.x, a.y - b.y) };
