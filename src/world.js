// world state — combines procgen output with active signals

export class World {
  constructor(seed) {
    this.seed = seed;
    this.islands = [];
    this.stations = [];
    this.player = { pos: { x: 0, y: 0 }, dial: 88.5 };
  }

  load(chainData) {
    this.islands = chainData;
  }
}
