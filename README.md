# atlas-engine

Custom engine for ATLAS — a procedural exploration game.

Solo project by [@atlasdev](https://atlasdev-tr.netlify.app). Engine handles:

- procedural island chain generation (seeded simplex noise + chunk-local rng)
- WebAudio carrier signal synthesis
- minimal renderer (canvas2d, no webgl)

## Status

WIP — ~12k LOC. Used internally for ATLAS, planned 14.05.2026 release.

## TODO

- [ ] investigate audio buffer anomaly (seed-independent pattern, 414.5/827.2)
- [ ] signal decode pipeline cleanup
- [ ] release build pipeline

## License

All rights reserved (for now).

## Performance

v3 generator: ~4.3ms per chain (down from 18ms in v2).
