import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

/**
 * "Noche tapatía" — moonlit rows of blue agave, drifting carbón embers and a
 * cobalt-rimmed blown-glass cantarito. All geometry is procedural (no downloads).
 */

const COLORS = {
  sky: '#0c111c',
  agave: '#4f8a8b',
  agaveDark: '#2c5658',
  brasa: '#ff6b2c',
  cobalto: '#2148a6',
  cal: '#f3e9da',
  barro: '#b5643a',
};

/* ---------------------------------------------------------------- agave */

function AgaveField({ plants, leaves = 13 }: { plants: number; leaves?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => {
    // Sharp, flat, slightly cupped leaf: a 4-sided cone flattened on Z.
    const g = new THREE.ConeGeometry(0.11, 1, 4, 1, false);
    g.translate(0, 0.5, 0);
    g.scale(1, 1, 0.32);
    return g;
  }, []);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const col = new THREE.Color();
    let i = 0;
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const rows = Math.ceil(plants / 12);
    for (let r = 0; r < rows; r++) {
      const z = -2 - r * 1.35;
      const perRow = Math.ceil(plants / rows);
      for (let c = 0; c < perRow && i < plants * leaves; c++) {
        // rows converge toward the horizon like a planted agave field
        const x = (c - perRow / 2) * (1.25 + r * 0.05) + (r % 2) * 0.6 + (rnd() - 0.5) * 0.3;
        const scale = 0.75 + rnd() * 0.45;
        for (let l = 0; l < leaves; l++) {
          const yaw = (l / leaves) * Math.PI * 2 + rnd() * 0.3;
          const inner = l % 3 === 0;
          const tilt = inner ? 0.25 + rnd() * 0.2 : 0.65 + rnd() * 0.45;
          e.set(0, yaw, 0, 'YXZ');
          q.setFromEuler(e);
          const qt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tilt);
          q.multiply(qt);
          const len = (inner ? 1.15 : 0.95) * scale * (0.85 + rnd() * 0.3);
          s.set(scale, len, scale);
          p.set(x, -1.2, z);
          m.compose(p, q, s);
          mesh.setMatrixAt(i, m);
          col.set(rnd() > 0.5 ? COLORS.agave : COLORS.agaveDark).multiplyScalar(0.7 + rnd() * 0.5);
          mesh.setColorAt(i, col);
          i++;
        }
      }
    }
    mesh.count = i;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [plants, leaves]);

  return (
    <instancedMesh ref={ref} args={[geo, undefined, plants * leaves]} frustumCulled={false}>
      <meshStandardMaterial roughness={0.55} metalness={0.1} />
    </instancedMesh>
  );
}

/* ---------------------------------------------------------------- glass */

function Cantarito({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const profile = useMemo(() => {
    // Blown-glass cup: rounded belly, slight waist, flared lip.
    const pts: THREE.Vector2[] = [];
    const n = 24;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const y = t * 1.6;
      const r = 0.42 + Math.sin(t * Math.PI * 0.95) * 0.22 - t * 0.06 + (t > 0.9 ? (t - 0.9) * 1.2 : 0);
      pts.push(new THREE.Vector2(Math.max(0.02, t === 0 ? 0.02 : r), y));
    }
    return pts;
  }, []);

  const bubbles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const a = i * 2.39996;
        const rr = 0.2 + ((i * 37) % 10) / 40;
        return { pos: [Math.cos(a) * rr, 0.25 + ((i * 53) % 100) / 80, Math.sin(a) * rr] as [number, number, number], s: 0.012 + ((i * 17) % 7) / 400 };
      }),
    [],
  );

  useFrame((_, dt) => {
    if (animate && group.current) group.current.rotation.y += dt * 0.25;
  });

  return (
    <group ref={group} position={[3.4, -1.15, -0.6]} rotation={[0.08, 0, -0.05]} scale={0.72}>
      <mesh>
        <latheGeometry args={[profile, 48]} />
        <meshPhysicalMaterial
          color="#9fb6f2"
          transmission={1}
          thickness={0.35}
          roughness={0.06}
          ior={1.45}
          attenuationColor={COLORS.cobalto}
          attenuationDistance={1.2}
          clearcoat={1}
          envMapIntensity={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* cobalt rim */}
      <mesh position={[0, 1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[profile[profile.length - 1].x, 0.035, 12, 64]} />
        <meshStandardMaterial color={COLORS.cobalto} emissive={COLORS.cobalto} emissiveIntensity={2.2} roughness={0.2} />
      </mesh>
      {bubbles.map((b, i) => (
        <mesh key={i} position={b.pos}>
          <sphereGeometry args={[b.s, 8, 8]} />
          <meshStandardMaterial color="#dfe8ff" emissive="#9fb6f2" emissiveIntensity={0.6} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function ClayCantarito() {
  const profile = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const n = 20;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const r = 0.18 + Math.sin(t * Math.PI) * 0.34 + (t > 0.85 ? (t - 0.85) * 0.8 : 0);
      pts.push(new THREE.Vector2(t === 0 ? 0.01 : r, t * 0.85));
    }
    return pts;
  }, []);
  return (
    <group position={[4.5, -1.2, -1.4]} rotation={[0, 0.6, 0.04]} scale={0.8}>
      <mesh>
        <latheGeometry args={[profile, 32]} />
        <meshStandardMaterial color={COLORS.barro} roughness={0.85} />
      </mesh>
      {/* painted band */}
      <mesh position={[0, 0.43, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.515, 0.012, 6, 48]} />
        <meshStandardMaterial color={COLORS.cal} roughness={0.6} />
      </mesh>
    </group>
  );
}

/* ---------------------------------------------------------------- embers */

function Embers({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = -4 + Math.random() * 8;
      positions[i * 3 + 1] = -1.4 + Math.random() * 5;
      positions[i * 3 + 2] = -2 + Math.random() * 4;
      speeds[i] = 0.25 + Math.random() * 0.6;
    }
    return { positions, speeds };
  }, [count]);

  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,240,220,1)');
    g.addColorStop(0.3, 'rgba(255,140,60,0.9)');
    g.addColorStop(1, 'rgba(255,107,44,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 32);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useFrame((state, dt) => {
    if (!animate || !ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      arr[i * 3] += Math.sin(t * 0.8 + i) * dt * 0.12;
      if (arr[i * 3 + 1] > 3.8) {
        arr[i * 3 + 1] = -1.4;
        arr[i * 3] = -4 + Math.random() * 8;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        color={COLORS.brasa}
        size={0.09}
        sizeAttenuation
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

function Stars({ count = 500 }: { count?: number }) {
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.42;
      const r = 40;
      a[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      a[i * 3 + 1] = Math.cos(phi) * r * 0.6 + 2;
      a[i * 3 + 2] = -Math.abs(Math.sin(phi) * Math.sin(theta) * r) - 10;
    }
    return a;
  }, [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={COLORS.cal} size={0.08} sizeAttenuation transparent opacity={0.75} depthWrite={false} fog={false} />
    </points>
  );
}

/* ---------------------------------------------------------------- rig */

function Rig({ animate }: { animate: boolean }) {
  const { camera, pointer } = useThree();
  const grill = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.03;
    camera.position.y += (1.1 + pointer.y * 0.25 - camera.position.y) * 0.03;
    camera.lookAt(0.4, 0.2, -4);
    if (grill.current) grill.current.intensity = 14 + Math.sin(t * 7) * 2 + Math.sin(t * 13.3) * 1.5;
  });
  return <pointLight ref={grill} position={[-1.5, -1.1, 2.2]} color={COLORS.brasa} intensity={14} distance={9} decay={1.6} />;
}

/* ---------------------------------------------------------------- scene */

export default function HeroScene({
  active,
  reducedMotion,
  lowPower,
  onReady,
}: {
  active: boolean;
  reducedMotion: boolean;
  lowPower: boolean;
  onReady?: () => void;
}) {
  const animate = !reducedMotion;
  useEffect(() => {
    // tell the parent once the first frame is up so it can fade the poster out
    const id = requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  return (
    <Canvas
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      frameloop={!active ? 'never' : animate ? 'always' : 'demand'}
      camera={{ position: [0, 1.1, 7.5], fov: 42, near: 0.1, far: 120 }}
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
      onCreated={({ gl, camera }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        camera.lookAt(0.4, 0.2, -4);
      }}
    >
      <color attach="background" args={[COLORS.sky]} />
      <fog attach="fog" args={[COLORS.sky, 6, 26]} />

      <hemisphereLight args={['#5d7bc4', '#120a06', 0.45]} />
      {/* moonlight from behind — rims the agave */}
      <directionalLight position={[3, 6, -10]} intensity={1.6} color="#b9c9ff" />
      <directionalLight position={[-4, 3, 6]} intensity={0.35} color="#ffd2b0" />
      <Rig animate={animate} />

      {/* moon */}
      <mesh position={[8.5, 5.4, -18]}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshBasicMaterial color="#fff4e2" toneMapped={false} fog={false} />
      </mesh>
      <mesh position={[8.5, 5.4, -18.5]}>
        <circleGeometry args={[2.6, 48]} />
        <meshBasicMaterial color="#2148a6" transparent opacity={0.22} depthWrite={false} fog={false} />
      </mesh>
      <Stars count={lowPower ? 250 : 500} />

      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, -8]}>
        <planeGeometry args={[80, 40]} />
        <meshStandardMaterial color="#0f0c0b" roughness={1} />
      </mesh>

      <AgaveField plants={lowPower ? 60 : 110} />
      <Cantarito animate={animate} />
      <ClayCantarito />
      <Embers count={lowPower ? 70 : 160} animate={animate} />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.62} luminanceSmoothing={0.2} />
        <Vignette eskil={false} offset={0.18} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  );
}
