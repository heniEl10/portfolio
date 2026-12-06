"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { input, player, useRide } from "./store";
import {
  BUILDINGS, CARS, COLLIDERS, FOUNTAIN_R, LANTERNS, MINARET, PALMS, ROAD_WIDTH, WORLD, ZONE_R, zoneOf,
} from "./world";
import { Building, Car, Fountain, Lantern, Minaret, Palm, Scooter, Zone } from "./Models";

const R = 0.6; // scooter collision radius
const MAX_SPEED = 8.5;
const OFFSET = new THREE.Vector3(20, 22, 20); // isometric camera offset
// Screen directions projected on the ground for that camera angle.
const SCREEN_UP = new THREE.Vector2(-1, -1).normalize();
const SCREEN_RIGHT = new THREE.Vector2(1, -1).normalize();


function useNight() {
  const [night, setNight] = useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("dark"));
  useEffect(() => {
    const mo = new MutationObserver(() => setNight(document.documentElement.classList.contains("dark")));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return night;
}

/* ---------------------------------------------------------------- */

function CameraRig() {
  const target = useRef(new THREE.Vector3());
  const started = useRide((s) => s.started);

  useFrame(({ clock, camera, size }, dt) => {
    const cam = camera as THREE.OrthographicCamera;
    const zoom = THREE.MathUtils.clamp(size.width / 31, 17, 40);
    if (Math.abs(cam.zoom - zoom) > 0.01) {
      cam.zoom = zoom;
      cam.updateProjectionMatrix();
    }
    const t = clock.elapsedTime;
    const goal = started
      ? new THREE.Vector3(player.x, 0, player.z)
      : new THREE.Vector3(Math.sin(t * 0.12) * 12, 0, Math.cos(t * 0.09) * 7);
    // keep the scooter visible to the left of the side panel when it's open
    if (useRide.getState().active && size.width >= 640) {
      const shift = 240 / zoom / Math.SQRT1_2 / 1.41;
      goal.x += SCREEN_RIGHT.x * shift;
      goal.z += SCREEN_RIGHT.y * shift;
    }
    target.current.lerp(goal, 1 - Math.exp(-dt * (started ? 4 : 1.2)));
    camera.position.copy(target.current).add(OFFSET);
    camera.lookAt(target.current);
  });
  return null;
}

/* ---------------------------------------------------------------- */

function Player() {
  const group = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const vel = useRef(new THREE.Vector2());
  const armed = useRef<string | null>(null); // zone we must leave before it can trigger again
  const progress = useRef<{ id: string; p: number } | null>(null);

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const st = useRide.getState();
    const canMove = st.started && !st.active;

    // ---- input → desired direction (world xz)
    let ix = 0, iy = 0;
    if (canMove) {
      const k = input.keys;
      if (k.has("arrowup") || k.has("w") || k.has("z")) iy += 1;
      if (k.has("arrowdown") || k.has("s")) iy -= 1;
      if (k.has("arrowleft") || k.has("a") || k.has("q")) ix -= 1;
      if (k.has("arrowright") || k.has("d")) ix += 1;
      ix += input.joy.x;
      iy += input.joy.y;
    }
    const dir = new THREE.Vector2();
    if (ix || iy) {
      input.target = null;
      dir.addScaledVector(SCREEN_RIGHT, ix).addScaledVector(SCREEN_UP, iy);
      if (dir.length() > 1) dir.normalize();
    } else if (canMove && input.target) {
      const dx = input.target.x - player.x, dz = input.target.z - player.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.4) input.target = null;
      else dir.set(dx / dist, dz / dist).multiplyScalar(Math.min(1, dist / 1.5));
    }

    vel.current.lerp(dir.multiplyScalar(MAX_SPEED), 1 - Math.exp(-dt * 5));
    let nx = player.x + vel.current.x * dt;
    let nz = player.z + vel.current.y * dt;

    // ---- collisions
    for (const c of COLLIDERS) {
      const minX = c.minX - R, maxX = c.maxX + R, minZ = c.minZ - R, maxZ = c.maxZ + R;
      if (nx > minX && nx < maxX && nz > minZ && nz < maxZ) {
        const pushes = [nx - minX, maxX - nx, nz - minZ, maxZ - nz];
        const m = Math.min(...pushes);
        if (m === pushes[0]) nx = minX;
        else if (m === pushes[1]) nx = maxX;
        else if (m === pushes[2]) nz = minZ;
        else nz = maxZ;
      }
    }
    const fd = Math.hypot(nx, nz);
    if (fd < FOUNTAIN_R + R) {
      nx = (nx / (fd || 1)) * (FOUNTAIN_R + R);
      nz = (nz / (fd || 1)) * (FOUNTAIN_R + R);
    }
    nx = THREE.MathUtils.clamp(nx, -WORLD, WORLD);
    nz = THREE.MathUtils.clamp(nz, -WORLD, WORLD);
    player.x = nx;
    player.z = nz;
    player.speed = vel.current.length();

    // ---- heading + lean
    if (player.speed > 0.4) {
      const want = Math.atan2(vel.current.x, vel.current.y);
      let diff = want - player.heading;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      player.heading += diff * (1 - Math.exp(-dt * 10));
      if (body.current) body.current.rotation.z = THREE.MathUtils.lerp(body.current.rotation.z, -diff * 0.5, 0.15);
    } else if (body.current) body.current.rotation.z *= 0.9;

    if (group.current) {
      group.current.position.set(player.x, Math.sin(clock.elapsedTime * 14) * 0.015 * Math.min(1, player.speed), player.z);
      group.current.rotation.y = player.heading;
    }

    // ---- check-in zones
    if (!st.started || st.active) return;
    let inside: string | null = null;
    for (const b of BUILDINGS) {
      const z = zoneOf(b);
      if (Math.hypot(player.x - z.x, player.z - z.z) < ZONE_R) inside = b.id;
    }
    if (armed.current && inside !== armed.current) armed.current = null;
    if (inside && inside !== armed.current) {
      const p = progress.current?.id === inside ? progress.current.p + dt / 1.1 : dt / 1.1;
      progress.current = { id: inside, p };
      if (p >= 1) {
        progress.current = null;
        armed.current = inside;
        input.target = null;
        vel.current.set(0, 0);
        st.checkIn(inside, new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
      } else if (!st.checking || st.checking.id !== inside || Math.abs(st.checking.progress - p) > 0.04) {
        st.setChecking({ id: inside, progress: p });
      }
    } else if (progress.current || st.checking) {
      progress.current = null;
      st.setChecking(null);
    }
  });

  return (
    <group ref={group}>
      <group ref={body}>
        <Scooter />
      </group>
    </group>
  );
}

/* ---------------------------------------------------------------- */

function Ground({ night }: { night: boolean }) {
  const asphalt = night ? "#3a3d44" : "#7c766c";
  const sidewalk = night ? "#5b5a57" : "#e7dcc8";
  const lines = useMemo(() => {
    const out: [number, number, boolean][] = [];
    for (let x = -WORLD; x <= WORLD; x += 3) if (Math.abs(x) > 6) out.push([x, 0, true]);
    for (let z = -16; z <= 16; z += 3) if (Math.abs(z) > 6) out.push([0, z, false]);
    return out;
  }, []);

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onPointerDown={(e) => {
          const st = useRide.getState();
          if (!st.started || st.active) return;
          input.target = { x: e.point.x, z: e.point.z };
        }}
      >
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial color={night ? "#2a2c30" : "#e6d2ad"} roughness={1} />
      </mesh>
      {/* sidewalks */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[WORLD * 2 + 8, 0.06, ROAD_WIDTH + 3]} />
        <meshStandardMaterial color={sidewalk} />
      </mesh>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[ROAD_WIDTH + 3, 0.06, 36]} />
        <meshStandardMaterial color={sidewalk} />
      </mesh>
      {/* roads */}
      <mesh position={[0, 0.07, 0]} receiveShadow>
        <boxGeometry args={[WORLD * 2 + 8, 0.04, ROAD_WIDTH]} />
        <meshStandardMaterial color={asphalt} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.07, 0]} receiveShadow>
        <boxGeometry args={[ROAD_WIDTH, 0.04, 34]} />
        <meshStandardMaterial color={asphalt} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.075, 0]} receiveShadow>
        <cylinderGeometry args={[FOUNTAIN_R + 3.2, FOUNTAIN_R + 3.2, 0.04, 48]} />
        <meshStandardMaterial color={asphalt} roughness={0.95} />
      </mesh>
      {lines.map(([x, z, horiz]) => (
        <mesh key={`${x}:${z}`} position={[x, 0.1, z]}>
          <boxGeometry args={horiz ? [1.4, 0.01, 0.14] : [0.14, 0.01, 1.4]} />
          <meshStandardMaterial color="#f4efe4" />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------------------------------------------------------- */

function World({ labels }: { labels: Record<string, string> }) {
  const night = useNight();
  const visited = useRide((s) => s.visited);
  const checking = useRide((s) => s.checking);
  const bg = night ? "#10141d" : "#f1e7d3";

  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 40, 80]} />
      <hemisphereLight args={[night ? "#3a4a7a" : "#fff7e8", night ? "#1a1a22" : "#d8c7a8", night ? 0.45 : 0.75]} />
      <directionalLight
        position={night ? [-14, 24, 10] : [14, 24, 8]}
        intensity={night ? 0.6 : 3}
        color={night ? "#9fb4ff" : "#fff1d6"}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-34}
        shadow-camera-right={34}
        shadow-camera-top={34}
        shadow-camera-bottom={-34}
        shadow-bias={-0.0005}
      />

      <Ground night={night} />
      <Fountain r={FOUNTAIN_R} />
      {BUILDINGS.map((b) => (
        <group key={b.id}>
          <Building b={b} label={labels[b.id] ?? b.id} visited={visited.includes(b.id)} night={night} />
          <Zone
            b={b}
            visited={visited.includes(b.id)}
            progress={checking?.id === b.id ? checking.progress : 0}
            accent={night ? "#5cc59b" : "#0e6b4f"}
          />
        </group>
      ))}
      {PALMS.map(([x, z]) => (
        <Palm key={`${x}:${z}`} x={x} z={z} />
      ))}
      {LANTERNS.map(([x, z]) => (
        <Lantern key={`${x}:${z}`} x={x} z={z} night={night} />
      ))}
      {CARS.map((c) => (
        <Car key={`${c.x}:${c.z}`} {...c} />
      ))}
      <Minaret x={MINARET.x} z={MINARET.z} night={night} />
      <Player />
      <CameraRig />
    </>
  );
}

export default function Scene({ labels, playing }: { labels: Record<string, string>; playing: boolean }) {
  return (
    <Canvas
      orthographic
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 1.75]}
      camera={{ position: [20, 22, 20], zoom: 30, near: -100, far: 300 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ touchAction: playing ? "none" : "auto" }}
    >
      <World labels={labels} />
    </Canvas>
  );
}
