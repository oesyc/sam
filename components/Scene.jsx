'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const { clamp, lerp, damp } = THREE.MathUtils;
const smooth = (t) => t * t * (3 - 2 * t);
const seeded = (seed) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

/* The glowing core moves/scales/changes colour as you pass each section.
   d = desktop [x, y, z, scale], m = mobile. Edit freely. */
const SECTION_IDS = ['hero', 'services', 'projects', 'stack', 'contact'];
const KEYS = [
  { c: '#7c5cff', d: [2.8, 0.1, 0, 1.25], m: [0, 2.0, -2.5, 0.8] },
  { c: '#22d3ee', d: [0, 0, -5.5, 1.7], m: [0, 2.2, -5, 0.8] },
  { c: '#ec4899', d: [0, 0.4, -8, 1.9], m: [0, 0.6, -8, 1.4] },
  { c: '#34d399', d: [3.6, 0, -1.5, 1.0], m: [0, 2.4, -4.5, 0.7] },
  { c: '#7c5cff', d: [0, 0, -1, 1.6], m: [0, 0.8, -3, 1.1] },
];

/* ---------- reads the scroll position -> which section + how far through it ---------- */
function Tracker({ shared, path }) {
  const tops = useRef([]);

  useEffect(() => {
    const measure = () => {
      const els = SECTION_IDS.map((id) => document.getElementById(id));
      if (els.some((el) => !el)) {
        tops.current = []; // not the home page
        return;
      }
      tops.current = els.map((el) => el.getBoundingClientRect().top + window.scrollY);
    };
    measure();
    const t1 = setTimeout(measure, 250);
    const t2 = setTimeout(measure, 1200);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [path]);

  useFrame((state) => {
    const sh = shared.current;
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    sh.scroll = y;
    sh.progress = clamp(y / maxScroll, 0, 1);
    sh.mobile = state.size.width < 800;

    const t = tops.current;
    if (t.length === SECTION_IDS.length) {
      const c = y + window.innerHeight * 0.5;
      let i = 0;
      for (let k = 0; k < t.length; k++) if (c >= t[k]) i = k;
      const end = i + 1 < t.length ? t[i + 1] : document.documentElement.scrollHeight;
      sh.i = i;
      sh.f = clamp((c - t[i]) / Math.max(1, end - t[i]), 0, 1);
    } else {
      // inner pages: spread the keys across the page height
      const q = sh.progress * (KEYS.length - 1);
      sh.i = Math.min(KEYS.length - 2, Math.floor(q));
      sh.f = q - sh.i;
    }
  });

  return null;
}

/* ---------- the hero object ---------- */
function Core({ shared }) {
  const root = useRef();
  const spin = useRef();
  const shell = useRef();
  const r1 = useRef();
  const r2 = useRef();
  const r3 = useRef();
  const orbit = useRef();
  const matRef = useRef();

  const cur = useMemo(() => ({ x: 2.8, y: 0.1, z: 0, s: 1.25, color: new THREE.Color(KEYS[0].c) }), []);
  const ca = useMemo(() => new THREE.Color(), []);
  const cb = useMemo(() => new THREE.Color(), []);

  const lineMat = useMemo(() => new THREE.MeshBasicMaterial({ color: KEYS[0].c, transparent: true, opacity: 0.55 }), []);
  const wireMat = useMemo(() => new THREE.MeshBasicMaterial({ color: KEYS[0].c, wireframe: true, transparent: true, opacity: 0.16 }), []);
  const orbMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: KEYS[0].c, emissiveIntensity: 1.3, roughness: 0.3, metalness: 0.4 }),
    []
  );
  const orbs = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        const r = 2.1 + (i % 3) * 0.35;
        return { pos: [Math.cos(a) * r, Math.sin(i * 1.7) * 0.9, Math.sin(a) * r], s: 0.07 + (i % 3) * 0.035 };
      }),
    []
  );

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const sh = shared.current;
    const a = KEYS[sh.i] || KEYS[0];
    const b = KEYS[Math.min(sh.i + 1, KEYS.length - 1)];
    const k = smooth(clamp((sh.f - 0.62) / 0.38, 0, 1));
    const m = sh.mobile ? 'm' : 'd';
    const pa = a[m];
    const pb = b[m];

    cur.x = damp(cur.x, lerp(pa[0], pb[0], k), 3.5, d);
    cur.y = damp(cur.y, lerp(pa[1], pb[1], k), 3.5, d);
    cur.z = damp(cur.z, lerp(pa[2], pb[2], k), 3.5, d);
    cur.s = damp(cur.s, lerp(pa[3], pb[3], k), 3.5, d);

    ca.set(a.c);
    cb.set(b.c);
    ca.lerp(cb, k);
    cur.color.lerp(ca, 1 - Math.exp(-3 * d));

    const t = state.clock.elapsedTime;
    const sc = sh.scroll || 0;

    root.current.position.set(cur.x, cur.y, cur.z);
    root.current.scale.setScalar(cur.s);

    spin.current.rotation.y = damp(spin.current.rotation.y, t * 0.15 + sc * 0.0015 + state.pointer.x * 0.5, 4, d);
    spin.current.rotation.x = damp(spin.current.rotation.x, -state.pointer.y * 0.35 + sc * 0.0004, 4, d);

    shell.current.rotation.y = -t * 0.12;
    shell.current.rotation.x = t * 0.08;
    r1.current.rotation.x += d * 0.35;
    r1.current.rotation.y += d * 0.2;
    r2.current.rotation.y += d * 0.3;
    r2.current.rotation.z += d * 0.25;
    r3.current.rotation.x -= d * 0.28;
    r3.current.rotation.z += d * 0.4;
    orbit.current.rotation.y += d * 0.6;

    if (matRef.current) {
      matRef.current.color.copy(cur.color);
      matRef.current.emissive.copy(cur.color).multiplyScalar(0.28);
    }
    lineMat.color.copy(cur.color);
    wireMat.color.copy(cur.color);
    orbMat.emissive.copy(cur.color);
  });

  return (
    <group ref={root}>
      <group ref={spin}>
        <mesh>
          <icosahedronGeometry args={[1.15, 20]} />
          <MeshDistortMaterial ref={matRef} distort={0.38} speed={2} roughness={0.12} metalness={0.7} envMapIntensity={1.2} />
        </mesh>

        <mesh ref={shell} material={wireMat}>
          <icosahedronGeometry args={[1.6, 2]} />
        </mesh>

        <mesh ref={r1} material={lineMat}>
          <torusGeometry args={[2.0, 0.012, 8, 140]} />
        </mesh>
        <mesh ref={r2} material={lineMat}>
          <torusGeometry args={[2.35, 0.012, 8, 140]} />
        </mesh>
        <mesh ref={r3} material={lineMat}>
          <torusGeometry args={[2.7, 0.01, 8, 140]} />
        </mesh>

        <group ref={orbit}>
          {orbs.map((o, i) => (
            <mesh key={i} position={o.pos} scale={o.s} material={orbMat}>
              <octahedronGeometry args={[1, 0]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

/* ---------- starfield all around the camera ---------- */
function Particles({ shared }) {
  const ref = useRef();
  const geo = useMemo(() => {
    const rnd = seeded(11);
    const n = 1500;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const pal = ['#7c5cff', '#22d3ee', '#ec4899', '#ffffff'].map((c) => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      const r = 7 + rnd() * 34;
      const th = rnd() * Math.PI * 2;
      const ph = Math.acos(2 * rnd() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.8;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      const c = pal[Math.floor(rnd() * pal.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const s = shared.current.scroll || 0;
    ref.current.rotation.y = t * 0.015 + s * 0.00035;
    ref.current.rotation.x = s * 0.00012;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.07} sizeAttenuation vertexColors transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ---------- floating shapes that fly past at different speeds (parallax) ---------- */
function Shapes({ shared }) {
  const refs = useRef([]);
  const items = useMemo(() => {
    const rnd = seeded(5);
    const pal = ['#7c5cff', '#22d3ee', '#ec4899', '#34d399'];
    return Array.from({ length: 22 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      const z = -12 + rnd() * 13;
      const k = 0.0035 + ((z + 12) / 13) * 0.0075; // nearer = faster
      const appearAt = rnd() * 8000; // scroll px when it crosses the middle
      return {
        type: i % 4,
        x: side * (3.4 + rnd() * 6.5),
        z,
        k,
        base: rnd() * 6 - 3 - appearAt * k,
        s: 0.35 + rnd() * 0.55,
        rs: [0.1 + rnd() * 0.3, 0.1 + rnd() * 0.3],
        color: pal[i % pal.length],
        wire: i % 3 === 0,
      };
    });
  }, []);

  useFrame((state) => {
    const sh = shared.current;
    const t = state.clock.elapsedTime;
    const sc = sh.scroll || 0;
    const mx = sh.mobile ? 0.5 : 1;
    for (let i = 0; i < items.length; i++) {
      const m = refs.current[i];
      if (!m) continue;
      const it = items[i];
      m.position.set(it.x * mx, it.base + sc * it.k + Math.sin(t * 0.6 + i) * 0.25, it.z);
      m.rotation.x = t * it.rs[0] + i;
      m.rotation.y = t * it.rs[1];
    }
  });

  return (
    <>
      {items.map((it, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} scale={it.s}>
          {it.type === 0 && <octahedronGeometry args={[1, 0]} />}
          {it.type === 1 && <torusGeometry args={[0.8, 0.25, 16, 40]} />}
          {it.type === 2 && <icosahedronGeometry args={[1, 0]} />}
          {it.type === 3 && <boxGeometry args={[1.2, 1.2, 1.2]} />}
          <meshStandardMaterial
            color={it.color}
            emissive={it.color}
            emissiveIntensity={0.18}
            metalness={0.7}
            roughness={0.25}
            wireframe={it.wire}
          />
        </mesh>
      ))}
    </>
  );
}

export default function Scene({ path }) {
  const shared = useRef({ i: 0, f: 0, scroll: 0, progress: 0, mobile: false });

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ fov: 45, position: [0, 0, 9] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={document.body}
      eventPrefix="client"
    >
      <Tracker shared={shared} path={path} />

      <ambientLight intensity={0.45} />
      <pointLight position={[6, 4, 6]} intensity={60} color="#22d3ee" />
      <pointLight position={[-6, -3, 4]} intensity={50} color="#ec4899" />
      <directionalLight position={[0, 5, 5]} intensity={1.2} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 3]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.8} color="#7c5cff" position={[-5, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#22d3ee" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} />
      </Environment>

      <Core shared={shared} />
      <Particles shared={shared} />
      <Shapes shared={shared} />
    </Canvas>
  );
}
