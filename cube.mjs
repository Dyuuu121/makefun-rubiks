// Cube state for this solver entry.
// Representation: where each corner/edge cubie sits, plus how it is twisted/flipped.
// Facelet input order is U R F D L B, nine stickers per face.
// Algorithm lineage: cubejs (MIT) — see NOTICE for copyright lines.

export const FACES = 'URFDLB';

// Cubie numbering used everywhere below:
// corners: URF UFL ULB UBR DFR DLF DBL DRB
// edges:   UR UF UL UB DR DF DL DB FR FL BL BR
const sticker = (face, pos) => FACES.indexOf(face) * 9 + pos - 1;

const cornerStickers = [
  [sticker('U', 9), sticker('R', 1), sticker('F', 3)],
  [sticker('U', 7), sticker('F', 1), sticker('L', 3)],
  [sticker('U', 1), sticker('L', 1), sticker('B', 3)],
  [sticker('U', 3), sticker('B', 1), sticker('R', 3)],
  [sticker('D', 3), sticker('F', 9), sticker('R', 7)],
  [sticker('D', 1), sticker('L', 9), sticker('F', 7)],
  [sticker('D', 7), sticker('B', 9), sticker('L', 7)],
  [sticker('D', 9), sticker('R', 9), sticker('B', 7)],
];
const edgeStickers = [
  [sticker('U', 6), sticker('R', 2)],
  [sticker('U', 8), sticker('F', 2)],
  [sticker('U', 4), sticker('L', 2)],
  [sticker('U', 2), sticker('B', 2)],
  [sticker('D', 6), sticker('R', 8)],
  [sticker('D', 2), sticker('F', 8)],
  [sticker('D', 4), sticker('L', 8)],
  [sticker('D', 8), sticker('B', 8)],
  [sticker('F', 6), sticker('R', 4)],
  [sticker('F', 4), sticker('L', 6)],
  [sticker('B', 6), sticker('L', 4)],
  [sticker('B', 4), sticker('R', 6)],
];
const cornerNames = ['URF', 'UFL', 'ULB', 'UBR', 'DFR', 'DLF', 'DBL', 'DRB'];
const edgeNames = ['UR', 'UF', 'UL', 'UB', 'DR', 'DF', 'DL', 'DB', 'FR', 'FL', 'BL', 'BR'];

// One clockwise quarter turn per face, in U R F D L B order.
// cp/co describe corners, ep/eo describe edges.
export const BASIC = Object.freeze([
  { cp: [3, 0, 1, 2, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0], ep: [3, 0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [4, 1, 2, 0, 7, 5, 6, 3], co: [2, 0, 0, 1, 1, 0, 0, 2], ep: [8, 1, 2, 3, 11, 5, 6, 7, 4, 9, 10, 0], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [1, 5, 2, 3, 0, 4, 6, 7], co: [1, 2, 0, 0, 2, 1, 0, 0], ep: [0, 9, 2, 3, 4, 8, 6, 7, 1, 5, 10, 11], eo: [0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0] },
  { cp: [0, 1, 2, 3, 5, 6, 7, 4], co: [0, 0, 0, 0, 0, 0, 0, 0], ep: [0, 1, 2, 3, 5, 6, 7, 4, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [0, 2, 6, 3, 4, 1, 5, 7], co: [0, 1, 2, 0, 0, 2, 1, 0], ep: [0, 1, 10, 3, 4, 5, 9, 7, 8, 2, 6, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { cp: [0, 1, 3, 7, 4, 5, 2, 6], co: [0, 0, 1, 2, 0, 0, 2, 1], ep: [0, 1, 2, 11, 4, 5, 6, 10, 8, 9, 3, 7], eo: [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1] },
]);

export class Cube {
  constructor(src) {
    this.cp = src ? [...src.cp] : [0, 1, 2, 3, 4, 5, 6, 7];
    this.co = src ? [...src.co] : [0, 0, 0, 0, 0, 0, 0, 0];
    this.ep = src ? [...src.ep] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    this.eo = src ? [...src.eo] : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  }

  clone() {
    return new Cube(this);
  }

  cornerMultiply(turnDef) {
    const nextCp = [];
    const nextCo = [];
    for (let slot = 0; slot < 8; slot++) {
      const origin = turnDef.cp[slot];
      nextCp.push(this.cp[origin]);
      nextCo.push((this.co[origin] + turnDef.co[slot]) % 3);
    }
    this.cp = nextCp;
    this.co = nextCo;
    return this;
  }

  edgeMultiply(turnDef) {
    const nextEp = [];
    const nextEo = [];
    for (let slot = 0; slot < 12; slot++) {
      const origin = turnDef.ep[slot];
      nextEp.push(this.ep[origin]);
      nextEo.push((this.eo[origin] + turnDef.eo[slot]) % 2);
    }
    this.ep = nextEp;
    this.eo = nextEo;
    return this;
  }

  // Move encoding: faceIndex * 3 + power, power 0/1/2 = quarter/half/counter.
  turn(move) {
    const def = BASIC[Math.floor(move / 3)];
    for (let repeat = 0; repeat <= move % 3; repeat++) {
      this.cornerMultiply(def);
      this.edgeMultiply(def);
    }
    return this;
  }

  apply(moveList) {
    for (const move of moveList) this.turn(move);
    return this;
  }

  isSolved() {
    const cornersHome = this.cp.every((v, i) => v === i) && this.co.every((v) => v === 0);
    const edgesHome = this.ep.every((v, i) => v === i) && this.eo.every((v) => v === 0);
    return cornersHome && edgesHome;
  }

  toFacelets() {
    const stickers = new Array(54);
    for (let face = 0; face < 6; face++) stickers[face * 9 + 4] = FACES[face];
    for (let slot = 0; slot < 8; slot++) {
      for (let k = 0; k < 3; k++) {
        stickers[cornerStickers[slot][(k + this.co[slot]) % 3]] = cornerNames[this.cp[slot]][k];
      }
    }
    for (let slot = 0; slot < 12; slot++) {
      for (let k = 0; k < 2; k++) {
        stickers[edgeStickers[slot][(k + this.eo[slot]) % 2]] = edgeNames[this.ep[slot]][k];
      }
    }
    return stickers.join('');
  }

  static fromFacelets(text) {
    if (typeof text !== 'string' || !/^[URFDLB]{54}$/.test(text)) return null;
    for (let face = 0; face < 6; face++) {
      if (text[face * 9 + 4] !== FACES[face]) return null;
    }
    const cube = new Cube();
    const usedCorners = new Set();
    for (let slot = 0; slot < 8; slot++) {
      let orientation = 0;
      while (orientation < 3) {
        const colour = text[cornerStickers[slot][orientation]];
        if (colour === 'U' || colour === 'D') break;
        orientation++;
      }
      if (orientation === 3) return null;
      const wanted = [
        text[cornerStickers[slot][orientation]],
        text[cornerStickers[slot][(orientation + 1) % 3]],
        text[cornerStickers[slot][(orientation + 2) % 3]],
      ].join('');
      const cubie = cornerNames.indexOf(wanted);
      if (cubie < 0 || usedCorners.has(cubie)) return null;
      usedCorners.add(cubie);
      cube.cp[slot] = cubie;
      cube.co[slot] = orientation;
    }
    const usedEdges = new Set();
    for (let slot = 0; slot < 12; slot++) {
      const first = text[edgeStickers[slot][0]];
      const second = text[edgeStickers[slot][1]];
      let cubie = edgeNames.indexOf(first + second);
      let flipped = 0;
      if (cubie < 0) {
        cubie = edgeNames.indexOf(second + first);
        flipped = 1;
      }
      if (cubie < 0 || usedEdges.has(cubie)) return null;
      usedEdges.add(cubie);
      cube.ep[slot] = cubie;
      cube.eo[slot] = flipped;
    }
    return cube.toFacelets() === text ? cube : null;
  }
}

export const moveName = (move) => FACES[Math.floor(move / 3)] + ['', '2', "'"][move % 3];

export function parseMoves(text) {
  const moves = [];
  for (const token of text.split(/\s+/)) {
    if (!token) continue;
    const match = /^([URFDLB])([2']?)$/.exec(token);
    if (!match) return null;
    const power = match[2] === '' ? 0 : match[2] === '2' ? 1 : 2;
    moves.push(FACES.indexOf(match[1]) * 3 + power);
  }
  return moves;
}
