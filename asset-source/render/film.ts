/**
 * The hero film, rendered in 3D: a heap of white powder that first reads as a mountain range, then a steel dish,
 * then one crystal. Units are millimetres. Used as the preview film and as start and end pictures for the
 * generated clips. Runs only in the render harness (render.mjs), never on the website.
 */
import * as THREE from "three";
import { SPANS, zoom } from "../../src/components/media/zoom";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const { lerp, smoothstep, clamp } = THREE.MathUtils;
const EXPOSURE = 0.8;
/** The scene colour that comes out of the film curve as the given screen colour. */
const before = (hex: string) => {
  const solve = (y: number) => {
    const [a, b, c] = [2.51 - 2.43 * y, 0.03 - 0.59 * y, -0.14 * y];
    return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a) / EXPOSURE;
  };
  const colour = new THREE.Color(hex);
  return colour.setRGB(solve(colour.r), solve(colour.g), solve(colour.b));
};
const NAVY = before("#0c2843");

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

/* Gradient noise with derivatives, for ridges that look eroded rather than bumpy. */
const next = rng(4417);
const P = new Uint8Array(512);
{
  const base = [...Array(256).keys()].sort(() => next() - 0.5);
  for (let i = 0; i < 512; i++) P[i] = base[i & 255];
}
const GX = new Float32Array(256).map(() => next() * 2 - 1);
const GY = new Float32Array(256).map(() => next() * 2 - 1);
const out = [0, 0, 0];
function noise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const du = 30 * fx * fx * (fx * (fx - 2) + 1), dv = 30 * fy * fy * (fy * (fy - 2) + 1);
  const h = (i: number, j: number) => P[P[(ix + i) & 255] + ((iy + j) & 255)];
  const a = h(0, 0), b = h(1, 0), c = h(0, 1), d = h(1, 1);
  const va = GX[a] * fx + GY[a] * fy, vb = GX[b] * (fx - 1) + GY[b] * fy;
  const vc = GX[c] * fx + GY[c] * (fy - 1), vd = GX[d] * (fx - 1) + GY[d] * (fy - 1);
  const k = va - vb - vc + vd;
  out[0] = va + u * (vb - va) + v * (vc - va) + u * v * k;
  out[1] = GX[a] + u * (GX[b] - GX[a]) + v * (GX[c] - GX[a]) + u * v * (GX[a] - GX[b] - GX[c] + GX[d]) + du * (vb - va + v * k);
  out[2] = GY[a] + u * (GY[b] - GY[a]) + v * (GY[c] - GY[a]) + u * v * (GY[a] - GY[b] - GY[c] + GY[d]) + dv * (vc - va + u * k);
  return out;
}

const RIM = 38.4;
/** Peaks along the main crest, and along a lower one behind it: x, extra height, half width. */
const FRONT = [[4.6, 4.6, 2.3], [1.1, 1.2, 0.9], [-1.4, 1, 1.1], [-4.1, 2.6, 1.8], [-9.2, 1.7, 2], [9.8, 2.2, 1.7], [14, 0.8, 2]];
const BACK = [[-6, 2.6, 2], [1.6, 2.2, 1.6], [8, 2.9, 1.8], [13, 1.2, 2]];
const ridge = (peaks: number[][], x: number) => peaks.reduce((h, [at, rise, half]) => h + rise * Math.exp(-Math.abs(x - at) / half), 0);
/** Height of the powder at x, z. */
function height(x: number, z: number) {
  const crest = (z0: number, top: number, peaks: number[][], width: number) => {
    const along = clamp(x, -15, 15);
    const wander = z - z0 - 1.3 * Math.sin(x * 0.42 + z0);
    const d = Math.hypot(x - along, wander);
    // The spurs below each peak wander sideways instead of running straight down.
    const down = Math.min(1, Math.abs(wander) / 1.6);
    const bend = down * (2.6 * noise(x * 0.16 + 9, z * 0.3 + z0)[0] + 0.9 * noise(x * 0.5, z * 0.95 + z0)[0]) + 0.16 * wander;
    const rise = ridge(peaks, x + bend) / (1 + (wander / 4.5) ** 2);
    return top - 0.012 * x * x + rise - Math.sqrt(d * d + 0.04) * width;
  };
  const [front, back] = [crest(1, 16.5, FRONT, 0.74), crest(-9.5, 14.2, BACK, 0.7)];
  const floor = 1.9 - 0.0006 * (x * x + z * z);
  const soft = (p: number, q: number, k: number) => k * Math.log(Math.exp(p / k) + Math.exp(q / k));
  const h = soft(soft(front, back, 0.5), floor, 0.7);
  const slope = smoothstep(h, 2, 9);
  let amp = 2.7, freq = 1 / 5.4, dx = 0, dz = 0, sum = 0;
  let px = x + 31.7, pz = z + 12.9;
  for (let i = 0; i < 11; i++) {
    const n = noise(px * freq, pz * freq);
    const value = i < 3 ? 0.42 - Math.sqrt(n[0] * n[0] + 0.004) * 1.7 : n[0];
    // A soft sign: a hard one makes the height jump along every ridge.
    const sign = i < 3 ? (-1.7 * n[0]) / Math.sqrt(n[0] * n[0] + 0.03) : 1;
    dx += n[1] * sign * amp * freq * 0.9;
    dz += n[2] * sign * amp * freq * 0.9;
    sum += (amp * value) / (1 + (dx * dx + dz * dz) * 0.8);
    amp *= 0.44;
    freq *= 2.03;
    [px, pz] = [0.82 * px + 0.57 * pz, -0.57 * px + 0.82 * pz];
  }
  return h + sum * lerp(0.08, 1, slope);
}

/** Where the camera ends: a point on the lit slope just under the main peak. */
const TARGET = new THREE.Vector3(3.6, 0, 3.6);
TARGET.y = height(TARGET.x, TARGET.z);

/** A disc whose mesh gets finer and finer towards the target, so detail holds as the camera closes in. */
function powder(rings: number, spokes: number) {
  const position = new Float32Array((rings + 1) * spokes * 3);
  for (let i = 0; i <= rings; i++) {
    const r = 0.4 * (Math.exp((i / rings) * Math.log(90 / 0.4 + 1)) - 1);
    for (let j = 0; j < spokes; j++) {
      const a = (j / spokes) * Math.PI * 2;
      let x = TARGET.x + Math.cos(a) * r, z = TARGET.z + Math.sin(a) * r;
      const from = Math.hypot(x, z), edge = Math.min(1, RIM / from);
      x *= edge; z *= edge;
      position.set([x, height(x, z), z], (i * spokes + j) * 3);
    }
  }
  const index = new Uint32Array(rings * spokes * 6);
  let n = 0;
  for (let i = 0; i < rings; i++)
    for (let j = 0; j < spokes; j++) {
      const a = i * spokes + j, b = i * spokes + ((j + 1) % spokes), c = a + spokes, d = b + spokes;
      index.set([a, b, c, b, d, c], n);
      n += 6;
    }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  geometry.computeVertexNormals();
  return geometry;
}

/** One small prism with bevelled ends, the usual habit of paracetamol form I. */
function crystal() {
  const body = new THREE.CylinderGeometry(1, 1, 1.9, 6, 1, true);
  const top = new THREE.CylinderGeometry(0.62, 1, 0.42, 6, 1, false).translate(0, 1.16, 0);
  const bottom = new THREE.CylinderGeometry(1, 0.62, 0.42, 6, 1, false).translate(0, -1.16, 0);
  const merged = mergeGeometries([body, top, bottom].map((g) => g.toNonIndexed().deleteAttribute("uv")))!;
  merged.scale(0.62, 0.8, 0.4).deleteAttribute("normal");
  merged.computeVertexNormals();
  return merged;
}

export function createFilm(canvas: HTMLCanvasElement, width: number, height_: number) {
  const renderer = new THREE.WebGLRenderer({ canvas, preserveDrawingBuffer: true });
  renderer.setSize(width, height_, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  const tall = height_ > width;

  const scene = new THREE.Scene();
  const backdrop = new THREE.Color();
  scene.background = backdrop;
  // Haze: pushes the back ridges away and dissolves the far edge of the bench.
  const haze = new THREE.Fog(backdrop, 1, 2);
  scene.fog = haze;

  // Studio reflections for the steel and the crystals: dark room, one long softbox on the left.
  const room = new THREE.Scene();
  room.background = new THREE.Color("#0a1a2a");
  const box = (w: number, h: number, x: number, y: number, z: number, power: number) => {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color("#eaf3fa").multiplyScalar(power), side: THREE.DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  };
  box(7, 5, -8, 5, 2, 9);
  box(10, 1.4, 5, 6, -7, 2.4);
  box(3, 6, 9, 2, 3, 0.7);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room, 0.02).texture;

  const white = new THREE.MeshStandardMaterial({ color: "#eef3f7", roughness: 1, envMapIntensity: 0.12 });
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  add(powder(1300, 2000), white);

  const steel = new THREE.MeshStandardMaterial({ color: "#c3ccd4", metalness: 1, roughness: 0.3, side: THREE.DoubleSide });
  const profile = [[0, 0], [34, 0], [39, 1.2], [42.2, 5], [43.4, 9.4], [44.6, 10], [45, 9.7], [43.9, 8.9], [42.9, 4.6], [39.6, 0.5], [34.4, -0.7], [0, -0.7]];
  const curve = new THREE.SplineCurve(profile.map(([x, y]) => new THREE.Vector2(x, y)));
  add(new THREE.LatheGeometry(curve.getPoints(90), 220), steel);
  const bench = add(new THREE.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2).translate(0, -0.75, 0), new THREE.MeshStandardMaterial({ color: "#2c4359", metalness: 0.7, roughness: 0.44 }));
  bench.castShadow = false;

  // Crystals lie on the slope around the target and grow into view only when the camera is close enough to see them.
  const grain = new THREE.MeshPhysicalMaterial({ color: "#dfe8ee", roughness: 0.16, flatShading: true, envMapIntensity: 1.5, clearcoat: 1, clearcoatRoughness: 0.05, emissive: "#9db4c8", emissiveIntensity: 0.14 });
  const COUNT = 26000;
  const grains = new THREE.InstancedMesh(crystal(), grain, COUNT);
  grains.castShadow = grains.receiveShadow = true;
  grains.frustumCulled = false;
  scene.add(grains);
  const pick = rng(90210);
  const bits = Array.from({ length: COUNT }, (_, i) => {
    const r = 0.16 + 9 * pick() ** 1.25, a = pick() * Math.PI * 2;
    const x = TARGET.x + Math.cos(a) * r, z = TARGET.z + Math.sin(a) * r;
    const size = 0.05 + 0.1 * pick() ** 2 + r * 0.006;
    return { at: new THREE.Vector3(x, height(x, z) + size * (pick() * 0.9 - 0.15), z), size, r, turn: new THREE.Quaternion(pick() - 0.5, pick() - 0.5, pick() - 0.5, pick() - 0.5).normalize(), i };
  });

  const camera = new THREE.PerspectiveCamera(24, width / height_, 0.01, 2000);
  /** The view is stored as: what it looks at, from which direction, and how many millimetres wide it is. */
  const end = new THREE.Vector3(-0.32, 0.5, 0.8).normalize();
  // The hero crystal lies with one broad face square to the final view.
  const hero = new THREE.Mesh(crystal(), grain);
  hero.castShadow = hero.receiveShadow = true;
  hero.position.copy(TARGET).addScaledVector(end, 0.12);
  hero.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), end);
  hero.rotateZ(0.9);
  scene.add(hero);
  // Look point, direction the camera looks from, and how far the subject sits from the middle of the frame.
  const spans = tall ? SPANS.tall : SPANS.wide;
  const onFace = { look: hero.position.toArray(), from: end.toArray(), shift: [0, 0] };
  const keys = tall
    ? [{ look: [3.6, 17.6, 0], from: [0.12, 0.16, 1], shift: [0.05, -0.27] }, { look: [0, 6, 0], from: [0.02, 0.5, 1], shift: [0, -0.06] }, onFace]
    : [{ look: [1.4, 17.4, 0], from: [0.12, 0.16, 1], shift: [0.05, -0.26] }, { look: [0, 7, 0], from: [0.02, 0.42, 1], shift: [0.13, -0.05] }, onFace];
  const [right, up, view, focus] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];

  const pose = (t: number) => {
    const { leg, eased, span } = zoom(t, spans);
    const [a, b] = [keys[leg], keys[leg + 1]];
    // The look point follows the zoom, so the subject never slides out of frame.
    const f = (span - spans[leg]) / (spans[leg + 1] - spans[leg]);
    const mix = (p: number[], q: number[], k: number) => new THREE.Vector3(...p).lerp(new THREE.Vector3(...q), k);
    const s = leg ? f : eased;
    return { span, look: mix(a.look, b.look, f), from: mix(a.from, b.from, leg ? smoothstep(eased, 0, 0.8) : eased).normalize(), shift: [lerp(a.shift[0], b.shift[0], s), lerp(a.shift[1], b.shift[1], s)] };
  };

  const key = new THREE.DirectionalLight("#fff7ec", 1);
  const sky = new THREE.DirectionalLight("#a9c6e2", 1);
  for (const light of [key, sky]) {
    light.castShadow = true;
    light.shadow.mapSize.set(2048, 2048);
    light.shadow.radius = 1;
    scene.add(light, light.target);
  }
  scene.add(new THREE.AmbientLight("#8fb0d0", 0.34));

  const target = new THREE.WebGLRenderTarget(width, height_, { type: THREE.HalfFloatType, samples: 0 });
  const sums = [0, 1].map(() => new THREE.WebGLRenderTarget(width, height_, { type: THREE.FloatType }));
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pass = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => {
    const material = new THREE.ShaderMaterial({ fragmentShader, uniforms, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }", depthTest: false, depthWrite: false });
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
    return { s, uniforms };
  };
  const accumulate = pass("uniform sampler2D a,b; varying vec2 vUv; void main(){ gl_FragColor=texture2D(a,vUv)+min(texture2D(b,vUv),vec4(6.)); }", { a: { value: null }, b: { value: null } });
  const finish = pass(
    `uniform sampler2D a; uniform float n,fade,exposure; uniform vec3 face; varying vec2 vUv;
     vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
     vec3 srgb(vec3 c){ return mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c)); }
     void main(){ vec3 c=film(texture2D(a,vUv).rgb/n*exposure); vec2 q=vUv-.5; c*=1.-dot(q,q)*.35*(1.-fade);
       gl_FragColor=vec4(mix(srgb(c),face,fade),1.); }`,
    { a: { value: null }, n: { value: 1 }, fade: { value: 0 }, exposure: { value: 1 }, face: { value: new THREE.Vector3(0xdb / 255, 0xe4 / 255, 0xea / 255) } },
  );

  const matrix = new THREE.Matrix4(), scale = new THREE.Vector3();
  return {
    span: (t: number) => pose(t).span,
    render(t: number, samples: number) {
      const { span, look, from, shift } = pose(t);
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const distance = span / (2 * tan * camera.aspect);
      const eye = look.clone().addScaledVector(from, distance);
      camera.near = distance * 0.02;
      camera.far = distance * 30 + 900;
      camera.lookAt(look);
      view.copy(from).negate();
      right.crossVectors(view, THREE.Object3D.DEFAULT_UP).normalize();
      up.crossVectors(right, view);

      const close = 1 - smoothstep(Math.log(span), Math.log(7), Math.log(48));
      const last = smoothstep(t, 0.56, 0.62);
      grains.visible = hero.visible = last > 0 && close > 0;
      if (grains.visible) {
        bits.forEach((bit) => grains.setMatrixAt(bit.i, matrix.compose(bit.at, bit.turn, scale.setScalar(bit.size * close))));
        grains.instanceMatrix.needsUpdate = true;
        hero.scale.setScalar(0.17 * close);
      }
      backdrop.copy(NAVY);
      haze.color.copy(NAVY);
      haze.near = distance * lerp(0.95, 1.15, last);
      haze.far = distance * 3.4 + 40;

      const random = rng(1 + Math.round(t * 1e6));
      const reach = Math.min(span * 1.5, 120);
      // Deep focus while it passes for a landscape, macro focus once the scale is out.
      const lens = lerp(0.0015, tall ? 0.014 : 0.016, smoothstep(t, 0.12, 0.5));
      renderer.setRenderTarget(sums[0]);
      renderer.setClearColor(0, 0);
      renderer.clear();
      for (let n = 0; n < samples; n++) {
        // Camera on a lens disc, light on a small panel, sky from a random part of the dome: together they give
        // real depth of field, soft shadow edges and shaded hollows.
        const a = n * 2.39996 + random() * 0.4, r = Math.sqrt((n + random()) / samples) * distance * lens;
        camera.position.copy(eye).addScaledVector(right, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r);
        camera.up.set(0, 1, 0);
        camera.lookAt(look);
        camera.updateProjectionMatrix();
        camera.projectionMatrix.elements[8] = -2 * shift[0] + (random() - 0.5) * (2 / width);
        camera.projectionMatrix.elements[9] = -2 * shift[1] + (random() - 0.5) * (2 / height_);
        camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

        const place = (light: THREE.DirectionalLight, x: number, y: number, z: number, power: number) => {
          light.intensity = power;
          light.target.position.copy(look);
          light.position.copy(look).add(focus.set(x, y, z).normalize().multiplyScalar(300));
          light.target.updateMatrixWorld();
          const { camera: c } = light.shadow;
          c.left = c.bottom = -reach; c.right = c.top = reach; c.near = 1; c.far = 700;
          c.updateProjectionMatrix();
          light.shadow.bias = -0.00002 * Math.min(1, span / 20);
          light.shadow.normalBias = span * 0.0006;
        };
        const front = smoothstep(t, 0.62, 0.86);
        const soft = () => (random() - 0.5) * 0.12;
        place(key, -1 + soft(), lerp(0.4, 0.55, front) + soft(), lerp(-0.22, 0.5, front) + soft(), 4.6);
        const sa = random() * Math.PI * 2, sy = 0.15 + random() * 0.85, sr = Math.sqrt(1 - sy * sy * 0.98);
        place(sky, Math.cos(sa) * sr, sy, Math.sin(sa) * sr, 0.95);

        renderer.setRenderTarget(target);
        renderer.render(scene, camera);
        const [from_, to] = n % 2 ? [sums[1], sums[0]] : [sums[0], sums[1]];
        accumulate.uniforms.a.value = from_.texture;
        accumulate.uniforms.b.value = target.texture;
        renderer.setRenderTarget(to);
        renderer.render(accumulate.s, flat);
      }
      finish.uniforms.a.value = sums[samples % 2].texture;
      finish.uniforms.n.value = samples;
      finish.uniforms.exposure.value = EXPOSURE;
      finish.uniforms.fade.value = smoothstep(t, 0.9, 0.99);
      renderer.setRenderTarget(null);
      renderer.render(finish.s, flat);
      return canvas.toDataURL("image/png");
    },
  };
}
