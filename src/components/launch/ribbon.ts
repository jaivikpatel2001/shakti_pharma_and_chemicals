/**
 * The satin ribbon of the opening ceremony: a strip of cloth made of points tied to their neighbours, pulled by gravity and
 * moved by a light wind. Cutting it removes the ties across one line, and the two halves fall as cloth does. No library, one canvas.
 */

const COLUMNS = 104;
const ROWS = 6;
const POINTS = COLUMNS * ROWS;
/** The ribbon is cut just right of the bow, so the bow swings away with the left half. */
const BOW = Math.floor(COLUMNS * 0.5);
const CUT = BOW + 5;
const STEP = 1 / 120;

const SATIN = [0, 150, 136];
const GOLD = ["#8a6a24", "#f6e3a4", "#c79a3c", "#fff3c9", "#9d7629"];
const PAPER = ["#00a494", "#3cc9b9", "#ffffff", "#e6f0f4", "#e2bf6a", "#f6e3a4", "#33506c"];

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t));
const settle = (t: number) => 1 - (1 - clamp(t)) ** 3;
const spread = (width: number) => (Math.random() - 0.5) * width;

type Tie = [a: number, b: number, length: number, strength: number];
type Piece = { x: number; y: number; vx: number; vy: number; turn: number; spin: number; flip: number; roll: number; w: number; h: number; colour: string; round: boolean };

export function createRibbon(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  /** One half of the scissors, blade up, with the screw at 0, 0. The other half is its mirror. */
  const BLADE = new Path2D("M-8 6L-13 -60C-15 -130 -10 -190 5 -238C9 -170 10 -70 9 6Z");
  const EDGE = new Path2D("M5 -238C9 -170 10 -70 9 -14L3 -14C4 -90 4 -170 5 -238Z");
  const SHANK = new Path2D("M-9 0C-8 40 14 62 28 92L44 84C32 52 12 34 10 0Z");
  const LOOP = new Path2D("M52 78C86 78 100 112 96 146C92 178 66 188 46 172C24 154 18 82 52 78ZM54 94C36 98 40 146 56 158C68 166 78 158 80 142C82 118 72 92 54 94Z");

  /** A loop of the bow, its tail and the knot, drawn for the right side. */
  const BOW_LOOP = new Path2D("M0 0C34 -74 118 -92 142 -52C160 -18 96 28 0 6Z");
  const BOW_INSIDE = new Path2D("M10 2C46 -42 104 -58 122 -38C130 -20 78 8 10 2Z");
  const BOW_TAIL = new Path2D("M4 4C44 40 62 92 74 150L104 128L116 164C110 92 76 28 14 -4Z");

  const at = new Float32Array(POINTS * 3);
  const before = new Float32Array(POINTS * 3);
  let ties: Tie[] = [];
  let pieces: Piece[] = [];
  let [width, height, band] = [0, 0, 0];
  let [frame, last, spare, time] = [0, 0, 0, 0];
  let [hung, cutting, freed] = [0, Infinity, Infinity];
  let onCut = () => {};
  let onEnd = () => {};
  let split = 0;

  const resize = () => {
    const scale = Math.min(devicePixelRatio, 2);
    [width, height] = [canvas.clientWidth, canvas.clientHeight];
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  };

  /** Where the two ends are held. They come down from above and are then pulled apart. */
  const hold = () => {
    // As slow as a fall, so the middle hangs below the hands and is not left behind above them.
    const down = smooth(hung / 1.5);
    const taut = smooth((hung - 0.7) / 1.3);
    return { y: -band * 2 + (height * 0.44 + band * 2) * down, inset: width * (0.2 - 0.25 * taut) };
  };

  const hang = () => {
    band = clamp(Math.min(width * 0.13, height * 0.16), 54, 128);
    const long = (width * 1.1 * 1.018) / (COLUMNS - 1);
    const tall = band / (ROWS - 1);
    const { y, inset } = hold();
    for (let c = 0; c < COLUMNS; c++)
      for (let r = 0; r < ROWS; r++) {
        const i = (c * ROWS + r) * 3;
        const t = c / (COLUMNS - 1);
        at.set([inset + (width - 2 * inset) * t, y + r * tall + Math.sin(t * Math.PI) * height * 0.12, Math.sin(c * 0.24) * 6], i);
      }
    before.set(at);
    ties = [];
    const tie = (c: number, r: number, dc: number, dr: number, strength: number) => {
      if (c + dc < COLUMNS && r + dr < ROWS && r + dr >= 0) ties.push([c * ROWS + r, (c + dc) * ROWS + r + dr, Math.hypot(dc * long, dr * tall), strength]);
    };
    for (let c = 0; c < COLUMNS; c++)
      for (let r = 0; r < ROWS; r++) {
        tie(c, r, 1, 0, 1);
        tie(c, r, 0, 1, 1);
        tie(c, r, 1, 1, 0.5);
        tie(c, r, 1, -1, 0.5);
        tie(c, r, 3, 0, 0.12); // keeps satin from folding like paper
        tie(c, r, 0, 2, 0.5);
      }
  };

  const move = (dt: number) => {
    const pull = height * 1.45;
    for (let p = 0; p < POINTS; p++) {
      const i = p * 3;
      const c = Math.floor(p / ROWS);
      const wind = Math.sin(c * 0.21 - time * 1.9) * 420 + Math.sin(c * 0.09 + time * 1.1 + 2) * 300;
      const push = [split ? Math.sin(time * 2 + c * 0.1) * 60 : 0, pull, wind];
      for (let k = 0; k < 3; k++) {
        const now = at[i + k];
        at[i + k] = now + (now - before[i + k]) * 0.992 + push[k] * dt * dt;
        before[i + k] = now;
      }
    }
    const { y, inset } = hold();
    const held = time < freed;
    for (let pass = 0; pass < 14; pass++) {
      for (const [a, b, length, strength] of ties) {
        const [i, j] = [a * 3, b * 3];
        const [dx, dy, dz] = [at[j] - at[i], at[j + 1] - at[i + 1], at[j + 2] - at[i + 2]];
        const far = Math.hypot(dx, dy, dz) || 1;
        const share = ((far - length) / far) * 0.5 * strength;
        at[i] += dx * share;
        at[i + 1] += dy * share;
        at[i + 2] += dz * share;
        at[j] -= dx * share;
        at[j + 1] -= dy * share;
        at[j + 2] -= dz * share;
      }
      if (held)
        for (let r = 0; r < ROWS; r++) {
          at.set([inset, y + (r * band) / (ROWS - 1), 0], r * 3);
          at.set([width - inset, y + (r * band) / (ROWS - 1), 0], ((COLUMNS - 1) * ROWS + r) * 3);
        }
    }
  };

  /** Light on the cloth: a wide sheen across the band, and a bright line wherever a fold faces the lamp. */
  const shade = (c: number, r: number) => {
    const side = (dc: number, dr: number) => {
      const [i, j] = [(clamp(c - dc, 0, COLUMNS - 1) * ROWS + clamp(r - dr, 0, ROWS - 1)) * 3, (clamp(c + dc, 0, COLUMNS - 1) * ROWS + clamp(r + dr, 0, ROWS - 1)) * 3];
      return [at[j] - at[i], at[j + 1] - at[i + 1], at[j + 2] - at[i + 2]];
    };
    const [u, v] = [side(2, 0), side(0, 1)];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const size = Math.hypot(...n) || 1;
    const back = n[2] < 0;
    n = n.map((value) => (back ? -value : value) / size);
    const lamp = clamp(n[0] * -0.34 + n[1] * -0.42 + n[2] * 0.84);
    const gloss = clamp(n[0] * -0.2 + n[1] * -0.24 + n[2] * 0.95) ** 26;
    const across = 0.86 + 0.2 * Math.sin(((r + 0.6) / ROWS) * Math.PI);
    const light = (0.24 + 0.82 * lamp ** 1.5) * across * (back ? 0.62 : 1);
    return `rgb(${SATIN.map((value) => Math.round(clamp(value * light + 20 * light + gloss * across * 74, 0, 255))).join(" ")})`;
  };

  const drawCloth = () => {
    for (let c = 0; c < COLUMNS - 1; c++) {
      const [left, right] = [c * ROWS * 3, (c + 1) * ROWS * 3];
      const end = (ROWS - 1) * 3;
      const open = c === CUT ? split : 0;
      if (open >= 1) continue;
      const first = 0;
      const lastRow = open ? Math.floor((1 - open) * (ROWS - 1)) * 3 : end;
      if (open && !lastRow) continue;
      const fill = ctx.createLinearGradient(at[left], at[left + 1], at[left + end], at[left + end + 1]);
      for (let r = 0; r < ROWS; r++) fill.addColorStop(r / (ROWS - 1), shade(c, r));
      ctx.beginPath();
      ctx.moveTo(at[left + first] - 0.5, at[left + 1]);
      ctx.lineTo(at[right] + 0.5, at[right + 1]);
      for (let k = 3; k <= lastRow; k += 3) ctx.lineTo(at[right + k] + 0.5, at[right + k + 1]);
      for (let k = lastRow; k >= 0; k -= 3) ctx.lineTo(at[left + k] - 0.5, at[left + k + 1]);
      ctx.fillStyle = fill;
      ctx.fill();
      // The woven edges.
      ctx.strokeStyle = "rgb(150 240 228 / 0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const row of open ? [3] : [3, end - 3]) {
        const k = row === 3 ? 0 : end;
        const inner = row;
        const mix = (from: number) => [at[from + k] * 0.7 + at[from + inner] * 0.3, at[from + k + 1] * 0.7 + at[from + inner + 1] * 0.3] as const;
        ctx.moveTo(...mix(left));
        ctx.lineTo(...mix(right));
      }
      ctx.stroke();
    }
  };

  const drawBow = () => {
    const [i, j] = [(BOW * ROWS + 2) * 3, ((BOW + 2) * ROWS + 2) * 3];
    const size = band / 118;
    ctx.save();
    ctx.translate(at[i], (at[i + 1] + at[i + 4]) / 2);
    ctx.rotate(Math.atan2(at[j + 1] - at[i + 1], at[j] - at[i]));
    ctx.scale(size, size);
    const sway = Math.sin(time * 1.7) * 0.03;
    for (const part of [BOW_TAIL, BOW_LOOP])
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.rotate(sway * side);
        const fill = ctx.createLinearGradient(0, -70, 120, 90);
        for (const [stop, colour] of [[0, "#0b7f74"], [0.28, "#37cdbc"], [0.42, "#0a9c8d"], [0.7, "#056d63"], [1, "#0f9586"]] as const) fill.addColorStop(stop, colour);
        ctx.shadowColor = "rgb(4 40 44 / 0.4)";
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 5;
        ctx.fillStyle = fill;
        ctx.fill(part);
        ctx.shadowColor = "transparent";
        if (part === BOW_LOOP) {
          const inside = ctx.createLinearGradient(20, 0, 120, -40);
          inside.addColorStop(0, "#02443f");
          inside.addColorStop(1, "#0b8174");
          ctx.fillStyle = inside;
          ctx.fill(BOW_INSIDE);
        }
        ctx.restore();
      }
    const knot = ctx.createLinearGradient(-22, 0, 22, 0);
    for (const [stop, colour] of [[0, "#046057"], [0.35, "#4ad8c8"], [0.6, "#0a9a8b"], [1, "#04584f"]] as const) knot.addColorStop(stop, colour);
    ctx.fillStyle = knot;
    ctx.beginPath();
    ctx.roundRect(-21, -27, 42, 52, 13);
    ctx.fill();
    ctx.restore();
  };

  /** The scissors come up from below, close, and leave again. One blade passes behind the ribbon, one in front. */
  const shears = () => {
    const t = time - cutting;
    const [come, leave] = [settle(t / 0.85), smooth((t - 1.45) / 0.8)];
    const i = (CUT * ROWS + ROWS - 1) * 3;
    const size = band / 150;
    const line = split ? cutX : at[i] + 3;
    const under = split ? cutY : at[i + 1];
    return { x: line, y: under + 30 * size + (1 - come + leave * 1.2) * height * 0.75, size, open: 0.34 * (1 - smooth((t - 0.95) / 0.32)) + 0.12 * leave, seen: t > 0 && leave < 1 };
  };
  let [cutX, cutY] = [0, 0];

  const drawBlade = (side: 1 | -1) => {
    const { x, y, size, open, seen } = shears();
    if (!seen) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size * side, size);
    ctx.rotate(-open / 2);
    const gold = ctx.createLinearGradient(-20, 0, 90, 190);
    GOLD.forEach((colour, n) => gold.addColorStop(n / (GOLD.length - 1), colour));
    ctx.shadowColor = "rgb(7 23 38 / 0.45)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = gold;
    ctx.fill(LOOP, "evenodd");
    ctx.fill(SHANK);
    const steel = ctx.createLinearGradient(-14, 0, 10, 0);
    for (const [stop, colour] of [[0, "#b98d35"], [0.45, "#f8e7b0"], [0.6, "#d9b257"], [1, "#fff6d6"]] as const) steel.addColorStop(stop, colour);
    ctx.fillStyle = steel;
    ctx.fill(BLADE);
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "rgb(255 255 255 / 0.65)";
    ctx.fill(EDGE);
    if (side === 1) {
      ctx.fillStyle = "#7c5d1d";
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#fbeebf";
      ctx.beginPath();
      ctx.arc(-1.5, -1.5, 3.4, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  };

  const throwPaper = () => {
    const many = width < 700 ? 130 : 260;
    const force = Math.min(width, height * 1.6);
    pieces = Array.from({ length: many }, (_, n) => {
      // Two thirds burst from the cut, the rest falls from above a little later.
      const burst = n < many * 0.66;
      const angle = -Math.PI / 2 + spread(2.5);
      const speed = force * (0.35 + Math.random() * 1.05);
      const size = 6 + Math.random() * 7;
      return {
        x: burst ? cutX + spread(30) : Math.random() * width,
        y: burst ? cutY - band * Math.random() : -20 - Math.random() * height * 0.9,
        vx: burst ? Math.cos(angle) * speed : spread(80),
        vy: burst ? Math.sin(angle) * speed : 60,
        turn: Math.random() * 7, spin: spread(7), flip: Math.random() * 7, roll: 3 + Math.random() * 8,
        w: size, h: Math.random() < 0.3 ? size * 2.6 : size * 1.25,
        colour: PAPER[n % PAPER.length],
        round: n % 9 === 0,
      };
    });
  };

  const drawPaper = (dt: number) => {
    const drag = 0.18 ** dt;
    for (const p of pieces) {
      p.vx = p.vx * drag + Math.sin(time * 1.6 + p.turn) * 26 * dt;
      p.vy = p.vy * drag + 250 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.turn += p.spin * dt;
      p.flip += p.roll * dt;
      const face = Math.cos(p.flip);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.turn);
      ctx.scale(1, face);
      ctx.fillStyle = p.colour;
      ctx.beginPath();
      if (p.round) ctx.arc(0, 0, p.w * 0.6, 0, 7);
      else ctx.rect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.fill();
      if (face < 0) {
        ctx.fillStyle = "rgb(7 23 38 / 0.24)";
        ctx.fill();
      }
      ctx.restore();
    }
    pieces = pieces.filter((p) => p.y < height + 40);
  };

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (spare += dt; spare >= STEP; spare -= STEP) {
      time += STEP;
      hung += STEP;
      move(STEP);
    }
    const closed = clamp((time - cutting - 0.98) / 0.26);
    if (closed > split) {
      const i = (CUT * ROWS + ROWS - 1) * 3;
      if (!split) [cutX, cutY] = [at[i] + 3, at[i + 1]];
      split = closed;
      // The lower rows part first, as the blades close upwards.
      const whole = Math.ceil((1 - split) * ROWS);
      ties = ties.filter(([a, b]) => !(Math.floor(a / ROWS) <= CUT && Math.floor(b / ROWS) > CUT && Math.max(a % ROWS, b % ROWS) >= whole));
      if (split === 1) {
        freed = time + 1.5;
        throwPaper();
        onCut();
      }
    }
    ctx.clearRect(0, 0, width, height);
    drawBlade(-1);
    drawCloth();
    drawBow();
    drawBlade(1);
    drawPaper(dt);
    if (time > freed + 1.6 && !pieces.length) {
      ctx.clearRect(0, 0, width, height);
      frame = 0;
      return onEnd();
    }
    frame = requestAnimationFrame(tick);
  };

  addEventListener("resize", resize);
  return {
    /** Lets the ribbon down from above and pulls it tight. */
    start() {
      resize();
      hang();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    /** Brings the scissors. `cut` is called when the ribbon parts, `end` when the last paper has fallen. */
    cut(cut: () => void, end: () => void) {
      if (cutting < Infinity) return;
      cutting = time;
      [onCut, onEnd] = [cut, end];
    },
    stop() {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    },
  };
}
