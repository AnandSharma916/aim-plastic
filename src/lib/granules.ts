import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * One instanced mesh of PVC granules that morphs between shapes.
 * Progress 0 is the hero heap; 1 to 5 are the products, in page order.
 */
type Shape = {
  pos: Float32Array;
  col: Float32Array;
  size: number;
  align: number; // 0 = tumbled like loose granules, 1 = all facing the viewer
};
type V3 = [number, number, number];

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function build(n: number, size: number, align: number, at: (i: number) => { p: V3; c: string }): Shape {
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const color = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const { p, c } = at(i);
    pos.set(p, i * 3);
    color.set(c).toArray(col, i * 3);
  }
  return { pos, col, size, align };
}

/** Hex-packs the inside of a flat outline, in two layers, using about n granules. */
function plate(n: number, inside: (x: number, y: number) => boolean) {
  const perLayer = Math.ceil(n / 2);
  let points: [number, number][] = [];
  let step = 0.3;
  for (; step > 0.03; step *= 0.97) {
    points = [];
    let row = 0;
    for (let y = -2.6; y <= 2.6; y += step * 0.866, row++)
      for (let x = -2.6 + (row % 2 ? step / 2 : 0); x <= 2.6; x += step) if (inside(x, y)) points.push([x, y]);
    if (points.length >= perLayer) break;
  }
  return { points, step };
}

function shapes(n: number, narrow: boolean): Shape[] {
  const r = rng(7);
  const pick = (list: string[]) => list[Math.floor(r() * list.length)];

  // 0. Hero: a heap of loose granules
  const spread = narrow ? 3.6 : 9.5;
  const heap = build(n, narrow ? 0.27 : 0.34, 0, () => {
    const x = (r() * 2 - 1) * spread;
    const z = -3 + r() * 5.2;
    const peak = narrow ? 0.4 : 3.2;
    const h = 3.1 * Math.exp(-((x - peak) ** 2) / (narrow ? 5 : 13) - ((z + 0.6) ** 2) / 7);
    const band = x + Math.sin(z * 2) * 0.5 + (r() - 0.5) * 1.6;
    const cut = narrow ? [-0.8, 1.2] : [-0.6, 4.6];
    const c =
      band < cut[0]
        ? pick(["#ffffff", "#f1f4f8", "#dfe6ef"])
        : band < cut[1]
          ? pick(["#ffb400", "#ffa51f", "#ffc84a"])
          : pick(["#e3261f", "#d11a1a", "#f0453a"]);
    return { p: [x, -3.3 + h - r() * 0.35, z], c };
  });

  // 1. PVC compound: one giant granule
  const giant = build(n, 0.17, 0.15, (i) => {
    const R = 1.6;
    const H = 2.7;
    const tilt = (x: number, y: number, z: number): V3 => {
      const a = 0.75;
      const y1 = y * Math.cos(a) - z * Math.sin(a);
      const z1 = y * Math.sin(a) + z * Math.cos(a);
      const b = -0.4;
      return [x * Math.cos(b) - y1 * Math.sin(b), x * Math.sin(b) + y1 * Math.cos(b), z1];
    };
    const side = Math.floor(n * 0.62);
    const c = pick(["#ffffff", "#ffffff", "#e8eef7", "#bcd6ff"]);
    if (i < side) {
      const a = i * GOLDEN;
      return { p: tilt(Math.cos(a) * R, (i / side - 0.5) * H, Math.sin(a) * R), c };
    }
    const k = i - side;
    const cap = Math.floor((n - side) / 2);
    const top = k < cap;
    const q = Math.sqrt(((k % cap) + 0.5) / cap) * R;
    const a = k * GOLDEN;
    return { p: tilt(Math.cos(a) * q, ((top ? 1 : -1) * H) / 2, Math.sin(a) * q), c };
  });

  // 2. Lead-free: a leaf
  const turn = (x: number, y: number, a: number): [number, number] => [
    x * Math.cos(a) - y * Math.sin(a),
    x * Math.sin(a) + y * Math.cos(a),
  ];
  const leafHalf = (y: number) => (y < -1.75 || y > 2.3 ? 0 : 1.3 * Math.sin(Math.PI * ((y + 1.75) / 4.05) ** 0.8));
  const leaf = plate(n, (x, y) => {
    const [u, v] = turn(x, y, 0.55);
    return Math.abs(u) < leafHalf(v) || (Math.abs(u) < 0.09 && v > -2.5 && v < -1.6);
  });
  const leafShape = build(n, leaf.step * 0.92, 0.75, (i) => {
    const [x, y] = leaf.points[i % leaf.points.length];
    const [u, v] = turn(x, y, 0.55);
    const vein = Math.abs(u) < 0.08 || Math.abs(((v - Math.abs(u) * 0.8 + 5) % 0.62) - 0.31) < 0.055;
    const layer = i < leaf.points.length ? 0 : -leaf.step;
    return {
      p: [x, y, layer + Math.abs(u) * 0.45 - (vein ? 0.08 : 0)],
      c: vein ? "#ffffff" : pick(["#8be04e", "#a4ea63", "#79d043"]),
    };
  });

  // 3. Cable: outer sheath with three insulated cores
  const cores = [0, 1, 2].map((k) => {
    const a = (k / 3) * Math.PI * 2 + 0.5;
    return { y: Math.cos(a) * 0.5, z: Math.sin(a) * 0.5, c: ["#e3261f", "#ffc21a", "#2f7bff"][k] };
  });
  const fit = narrow ? 0.74 : 0.84;
  const cable = build(n, 0.135 * fit, 0.1, (i) => {
    const f = i / n;
    let x: number, y: number, z: number, c: string;
    const a = i * GOLDEN;
    if (f < 0.5) {
      x = -3 + (f / 0.5) * 3;
      y = Math.cos(a) * 1.12;
      z = Math.sin(a) * 1.12;
      c = pick(["#ff7a1a", "#ff8b33", "#f56c0c"]);
    } else {
      const k = i % 3;
      const g = (f - 0.5) / 0.5;
      const core = cores[k];
      const wire = g > 0.8;
      const rad = wire ? 0.2 : 0.42;
      x = wire ? 1.7 + ((g - 0.8) / 0.2) * 0.95 : -0.3 + (g / 0.8) * 2;
      y = core.y + Math.cos(a) * rad;
      z = core.z + Math.sin(a) * rad;
      c = wire ? pick(["#e9a277", "#d98a5b"]) : core.c;
    }
    const t = 0.42;
    const w = 0.55;
    const x1 = x * Math.cos(w) + z * Math.sin(w);
    const z1 = -x * Math.sin(w) + z * Math.cos(w);
    return {
      p: [
        (x1 * Math.cos(t) - y * Math.sin(t)) * fit + (narrow ? 0 : 0.35),
        (x1 * Math.sin(t) + y * Math.cos(t)) * fit,
        (z1 + 0.6) * fit,
      ],
      c,
    };
  });

  // 4. Flame retardant: a shield holding a flame
  const shieldHalf = (y: number) => (y > 2 ? 0 : y > 0.1 ? 1.75 : 1.75 * Math.sqrt(clamp(1 - ((0.1 - y) / 2.4) ** 1.7)));
  const shield = plate(n, (x, y) => Math.abs(x) < shieldHalf(y) && y < 1.65 + 0.35 * (1 - Math.abs(x) / 1.75));
  // Teardrop: round at the base, pointed and leaning at the tip
  const inFlame = (x: number, y: number, size: number) => {
    const t = (y + 1.4) / (2.7 * size);
    if (t < 0 || t > 1) return false;
    return Math.abs(x - 0.3 * size * Math.sin(t * 4.2) * t) < 2.4 * size * Math.sqrt(t) * (1 - t);
  };
  const shieldShape = build(n, shield.step * 0.92, 0.85, (i) => {
    const [x, y] = shield.points[i % shield.points.length];
    const flame = inFlame(x, y, 1);
    const heart = inFlame(x, y + 0.02, 0.52);
    const layer = i < shield.points.length ? 0 : -shield.step;
    return {
      p: [x, y, layer - x * x * 0.14 + (flame ? 0.22 : 0)],
      c: heart ? "#fff0a8" : flame ? pick(["#ff9d0a", "#ffb01f", "#ff8a00"]) : pick(["#ffffff", "#f3f3f3", "#e6e8ec"]),
    };
  });

  // 5. OEM: a gear in masterbatch colours
  const gear = plate(n, (x, y) => {
    const d = Math.hypot(x, y);
    const pitch = Math.PI / 4;
    const angle = Math.atan2(y, x);
    const across = d * Math.sin(angle - Math.round(angle / pitch) * pitch);
    return d > 0.75 && (d < 1.7 || (d < 2.25 && Math.abs(across) < 0.36));
  });
  const wheel = ["#0b55c9", "#e3261f", "#ffffff", "#0a7048", "#17191d", "#ff7a1a"];
  const gearShape = build(n, gear.step * 0.92, 0.85, (i) => {
    const [x, y] = gear.points[i % gear.points.length];
    const a = (Math.atan2(y, x) + Math.PI) / (Math.PI * 2);
    return { p: [x, y, i < gear.points.length ? 0 : -gear.step], c: wheel[Math.floor(a * 6) % 6] };
  });

  return [heap, giant, leafShape, cable, shieldShape, gearShape];
}

/** A short cylinder with softened edges, lying along z so its face can point at the viewer. */
function granuleGeometry() {
  const profile = [
    [0, -0.42],
    [0.4, -0.42],
    [0.5, -0.32],
    [0.5, 0.32],
    [0.4, 0.42],
    [0, 0.42],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(profile, 12).rotateX(Math.PI / 2);
}

export type Granules = { setProgress(p: number): void; setActive(on: boolean): void; dispose(): void };

export function createGranules(canvas: HTMLCanvasElement, still: boolean): Granules {
  const host = canvas.parentElement!;
  const narrow = host.clientWidth < 800;
  const n = narrow ? 1200 : 2400;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, narrow ? 2 : 1.5));
  renderer.shadowMap.enabled = !narrow;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.z = 11;

  const key = new THREE.DirectionalLight("#ffffff", 2.3);
  key.position.set(-5, 8, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 7, bottom: -7, near: 1, far: 25 });
  key.shadow.normalBias = 0.05;
  scene.add(key);

  const geometry = granuleGeometry();
  const material = new THREE.MeshStandardMaterial({ roughness: 0.38 });
  const mesh = new THREE.InstancedMesh(geometry, material, n);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.setColorAt(0, new THREE.Color());
  scene.add(mesh);

  const list = shapes(n, narrow);
  const r = rng(21);
  const loose: THREE.Quaternion[] = [];
  const delay = new Float32Array(n);
  const drift = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    loose.push(new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6.3, r() * 6.3, r() * 6.3)));
    delay[i] = r();
    drift.set([(r() - 0.5) * 5, (r() - 0.5) * 4, (r() - 0.5) * 4], i * 3);
  }
  const push = new Float32Array(n * 2);

  let target = 0;
  let progress = 0;
  let active = true;
  let frame = 0;
  let last = 0;
  let fall = still ? 1 : 0;
  let time = 0;
  const pointer = { x: 99, y: 99 };

  const facing = new THREE.Quaternion();
  const quat = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  const axis = new THREE.Vector3(0.6, 0.7, 0.4).normalize();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const matrix = new THREE.Matrix4();

  function draw() {
    const from = Math.min(Math.floor(progress), list.length - 1);
    const to = Math.min(from + 1, list.length - 1);
    const a = list[from];
    const b = list[to];
    // Each shape holds still while its text is centred, then changes between panels.
    const t = clamp((progress - from - 0.22) / 0.56);
    const placed = from === 0 ? smooth(t) : 1;

    mesh.position.set(narrow ? 0 : 2.35 * placed, (narrow ? 1.62 : 0) * placed, 0);
    mesh.scale.setScalar(1 + ((narrow ? 0.52 : 1.05) - 1) * placed);
    mesh.rotation.set(0, Math.sin(time * 0.5) * 0.32 * placed, 0);

    const colors = mesh.instanceColor!.array;
    for (let i = 0; i < n; i++) {
      const j = i * 3;
      const e = smooth(clamp(t * 1.5 - delay[i] * 0.5));
      const arc = Math.sin(e * Math.PI);
      const drop = fall < 1 ? (1 - clamp(fall * 1.9 - delay[i] * 0.9)) ** 2 * 11 : 0;

      position.set(
        a.pos[j] + (b.pos[j] - a.pos[j]) * e + drift[j] * arc,
        a.pos[j + 1] + (b.pos[j + 1] - a.pos[j + 1]) * e + drift[j + 1] * arc + drop,
        a.pos[j + 2] + (b.pos[j + 2] - a.pos[j + 2]) * e + drift[j + 2] * arc,
      );

      // Granules move aside for the pointer.
      const dx = position.x * mesh.scale.x + mesh.position.x - pointer.x;
      const dy = position.y * mesh.scale.y + mesh.position.y - pointer.y;
      const d = Math.hypot(dx, dy) || 1;
      const force = d < 1 ? ((1 - d) * 0.75) / d : 0;
      push[i * 2] += (dx * force - push[i * 2]) * 0.12;
      push[i * 2 + 1] += (dy * force - push[i * 2 + 1]) * 0.12;
      position.x += push[i * 2];
      position.y += push[i * 2 + 1];

      quat.copy(loose[i]).slerp(facing, a.align + (b.align - a.align) * e);
      const roll = arc * 4 + drop * 0.6 + (push[i * 2] - push[i * 2 + 1]) * 2;
      if (roll) quat.multiply(spin.setFromAxisAngle(axis, roll));
      scale.setScalar(a.size + (b.size - a.size) * e);
      mesh.setMatrixAt(i, matrix.compose(position, quat, scale));

      for (let k = 0; k < 3; k++) colors[j + k] = a.col[j + k] + (b.col[j + k] - a.col[j + k]) * e;
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor!.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    // The first frame can carry a timestamp from just before start().
    const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
    last = now;
    time += dt;
    fall = Math.min(1, fall + dt / 2);
    progress += (target - progress) * (1 - Math.exp(-dt * 9));
    draw();
    frame = requestAnimationFrame(tick);
  }

  function start() {
    cancelAnimationFrame(frame);
    if (still) {
      progress = target;
      draw();
    } else if (active) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (still) draw();
  }

  function onPointer(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const box = canvas.getBoundingClientRect();
    const half = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    pointer.x = (((e.clientX - box.left) / box.width) * 2 - 1) * half * camera.aspect;
    pointer.y = -(((e.clientY - box.top) / box.height) * 2 - 1) * half;
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  if (!still) window.addEventListener("pointermove", onPointer, { passive: true });
  resize();
  start();

  return {
    setProgress(p) {
      target = p;
      if (still) start();
    },
    setActive(on) {
      if (on === active) return;
      active = on;
      if (on) start();
      else cancelAnimationFrame(frame);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      mesh.dispose();
      geometry.dispose();
      material.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
