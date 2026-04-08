// simplex noise (stub — real impl in vendor)

export class SimplexNoise {
  constructor(rng) {
    this.rng = rng;
    this.perm = this._buildPerm();
  }
  _buildPerm() {
    const p = new Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
    return p.concat(p);
  }
  octaved(x, y, octaves, persistence) {
    let total = 0, freq = 1, amp = 1, max = 0;
    for (let i = 0; i < octaves; i++) {
      total += this._sample(x * freq, y * freq) * amp;
      max += amp;
      amp *= persistence;
      freq *= 2;
    }
    return total / max;
  }
  _sample(x, y) {
    return (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
  }
}
