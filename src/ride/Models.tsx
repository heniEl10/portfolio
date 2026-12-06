"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { type Building as B, facingRotation, zoneOf, ZONE_R } from "./world";
import { player, useRide } from "./store";

const WHITE = "#fbf8f2";

/* ---------------------------------------------------------------- */
/* Shop / school / post office                                       */
/* ---------------------------------------------------------------- */

function seeded(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return (n: number) => ((h = (h * 1103515245 + 12345) >>> 0) % 1000) / 1000 * n;
}

/** A row of shuttered windows along one wall (local +z face of the given width). */
function WindowRow({ width, y, z, night, accent, skipCenter }: { width: number; y: number; z: number; night: boolean; accent: string; skipCenter?: boolean }) {
  const n = Math.max(1, Math.floor(width / 2));
  const step = width / n;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = -width / 2 + step / 2 + i * step;
        if (skipCenter && Math.abs(x) < 1.1) return null;
        return (
          <group key={i} position={[x, y, z]}>
            <mesh>
              <boxGeometry args={[0.75, 0.95, 0.05]} />
              <meshStandardMaterial color={night ? "#ffcf7a" : "#33404f"} emissive={night ? "#ffb347" : "#000"} emissiveIntensity={night ? 1.1 : 0} />
            </mesh>
            {[-0.5, 0.5].map((sx) => (
              <mesh key={sx} position={[sx, 0, 0.02]}>
                <boxGeometry args={[0.24, 0.98, 0.05]} />
                <meshStandardMaterial color={accent} />
              </mesh>
            ))}
            <mesh position={[0, -0.56, 0.05]}>
              <boxGeometry args={[0.95, 0.08, 0.14]} />
              <meshStandardMaterial color="#d6c6ab" />
            </mesh>
          </group>
        );
      })}
    </>
  );
}

export function Building({ b, label, visited, night }: { b: B; label: string; visited: boolean; night: boolean }) {
  const { w, d, h } = b;
  const stripes = 8;
  const rnd = useMemo(() => seeded(b.id), [b.id]);
  const roof = useMemo(
    () => ({ tank: rnd(1) > 0.35, dish: rnd(1) > 0.5, plants: 1 + Math.floor(rnd(3)), laundry: rnd(1) > 0.45, stair: rnd(1) > 0.3 }),
    [rnd],
  );
  const pw = 0.14; // parapet thickness
  const labelRef = useRef<HTMLDivElement>(null);
  useFrame(({ size }) => {
    const el = labelRef.current;
    if (!el) return;
    const started = useRide.getState().started;
    const range = size.width < 640 ? 12 : 30;
    const show = started && Math.hypot(player.x - b.x, player.z - b.z) < range;
    const o = show ? "1" : "0";
    if (el.style.opacity !== o) el.style.opacity = o;
  });
  const upper = h > 4; // two rows of windows on taller buildings

  return (
    <group position={[b.x, 0, b.z]} rotation={[0, facingRotation(b.facing), 0]}>
      {/* plinth + body */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <boxGeometry args={[w + 0.3, 0.24, d + 0.3]} />
        <meshStandardMaterial color="#cdbd9f" />
      </mesh>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={b.wall} roughness={0.95} />
      </mesh>

      {/* roof terrace: tiled floor + parapet walls */}
      <mesh position={[0, h + 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[w - pw * 2, d - pw * 2]} />
        <meshStandardMaterial color={night ? "#6b5d4c" : "#d7b98f"} roughness={1} />
      </mesh>
      {[
        [0, d / 2 - pw / 2, w, pw],
        [0, -d / 2 + pw / 2, w, pw],
        [w / 2 - pw / 2, 0, pw, d],
        [-w / 2 + pw / 2, 0, pw, d],
      ].map(([x, z, sx, sz], i) => (
        <mesh key={i} position={[x, h + 0.25, z]} castShadow>
          <boxGeometry args={[sx, 0.5, sz]} />
          <meshStandardMaterial color={b.wall} roughness={0.9} />
        </mesh>
      ))}
      {/* rooftop life */}
      {roof.stair && (
        <mesh position={[-w / 2 + 1, h + 0.7, -d / 2 + 1]} castShadow>
          <boxGeometry args={[1.3, 1.4, 1.3]} />
          <meshStandardMaterial color={b.wall} />
        </mesh>
      )}
      {roof.tank && (
        <mesh position={[w / 2 - 0.9, h + 0.5, -d / 2 + 0.9]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 1, 14]} />
          <meshStandardMaterial color="#e8e4dc" />
        </mesh>
      )}
      {roof.dish && (
        <mesh position={[w / 2 - 0.8, h + 0.75, d / 2 - 1]} rotation={[0.7, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.05, 0.12, 16]} />
          <meshStandardMaterial color="#f2f2f2" />
        </mesh>
      )}
      {Array.from({ length: roof.plants }, (_, i) => (
        <group key={i} position={[-w / 2 + 0.6 + i * 0.7, h, d / 2 - 0.55]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.18, 0.14, 0.4, 10]} />
            <meshStandardMaterial color="#b5653c" />
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <icosahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial color="#4f9358" flatShading />
          </mesh>
        </group>
      ))}
      {roof.laundry && (
        <group position={[0.4, h, -0.2]}>
          {[-1.1, 1.1].map((x) => (
            <mesh key={x} position={[x, 0.55, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 1.1]} />
              <meshStandardMaterial color="#777" />
            </mesh>
          ))}
          {["#2e5bba", "#e0a526", "#fbf8f2", "#c8693f"].map((c, i) => (
            <mesh key={c} position={[-0.75 + i * 0.5, 0.82, 0]}>
              <boxGeometry args={[0.36, 0.42, 0.02]} />
              <meshStandardMaterial color={c} side={THREE.DoubleSide} />
            </mesh>
          ))}
        </group>
      )}

      {/* facades: windows on all four sides */}
      <WindowRow width={w} y={1.65} z={d / 2 + 0.03} night={night} accent={b.accent} skipCenter />
      {upper && <WindowRow width={w} y={h - 1.1} z={d / 2 + 0.03} night={night} accent={b.accent} />}
      <group rotation={[0, Math.PI, 0]}>
        <WindowRow width={w} y={1.65} z={d / 2 + 0.03} night={night} accent={b.accent} />
        {upper && <WindowRow width={w} y={h - 1.1} z={d / 2 + 0.03} night={night} accent={b.accent} />}
      </group>
      {[Math.PI / 2, -Math.PI / 2].map((r) => (
        <group key={r} rotation={[0, r, 0]}>
          <WindowRow width={d} y={upper ? h - 1.1 : 1.8} z={w / 2 + 0.03} night={night} accent={b.accent} />
        </group>
      ))}

      {/* zellige band (front) */}
      <mesh position={[0, 0.55, d / 2 + 0.011]}>
        <planeGeometry args={[w, 0.45]} />
        <meshStandardMaterial color="#1f6f8b" />
      </mesh>
      {Array.from({ length: Math.floor(w / 0.5) }, (_, i) => (
        <mesh key={i} position={[-w / 2 + 0.25 + i * 0.5, 0.55, d / 2 + 0.02]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshStandardMaterial color={i % 2 ? "#e0a526" : WHITE} />
        </mesh>
      ))}

      {/* arched door */}
      <mesh position={[0, 1.1, d / 2 + 0.03]}>
        <boxGeometry args={[1.3, 2.1, 0.08]} />
        <meshStandardMaterial color={b.accent} />
      </mesh>
      <mesh position={[0, 2.15, d / 2 + 0.03]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.65, 0.65, 0.08, 24, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={b.accent} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.15, d / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.06, 24, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#e9dcc3" side={THREE.DoubleSide} />
      </mesh>

      {/* striped awning */}
      <group position={[0, 2.95, d / 2 + 0.62]} rotation={[0.38, 0, 0]}>
        {Array.from({ length: stripes }, (_, i) => {
          const sw = (w * 0.86) / stripes;
          return (
            <mesh key={i} position={[-w * 0.43 + sw / 2 + i * sw, 0, 0]} castShadow>
              <boxGeometry args={[sw, 0.06, 1.35]} />
              <meshStandardMaterial color={i % 2 ? WHITE : b.accent} />
            </mesh>
          );
        })}
      </group>

      {/* kind-specific details */}
      {b.kind === "school" && (
        <group position={[w / 2 - 0.8, h + 0.5, d / 2 - 0.8]}>
          <mesh position={[0, 1.4, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 2.8]} />
            <meshStandardMaterial color="#888" />
          </mesh>
          <mesh position={[0.45, 2.45, 0]}>
            <boxGeometry args={[0.9, 0.55, 0.03]} />
            <meshStandardMaterial color="#c1272d" />
          </mesh>
          <mesh position={[0.45, 2.45, 0.02]} rotation={[0, 0, Math.PI / 5]}>
            <planeGeometry args={[0.2, 0.2]} />
            <meshStandardMaterial color="#006233" />
          </mesh>
        </group>
      )}
      {b.kind === "post" && (
        <group position={[w / 2 + 0.2, 0, d / 2 + 0.9]}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[0.45, 1, 0.4]} />
            <meshStandardMaterial color="#e0a526" />
          </mesh>
          <mesh position={[0, 1.04, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.45, 16, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#e0a526" />
          </mesh>
        </group>
      )}
      {/* crates / pots outside shops */}
      {b.kind === "shop" && (
        <group position={[-w / 2 + 0.7, 0, d / 2 + 0.7]}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <boxGeometry args={[0.55, 0.5, 0.55]} />
            <meshStandardMaterial color="#b98a55" />
          </mesh>
          <mesh position={[0.15, 0.62, 0.05]} castShadow>
            <icosahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#e07a2f" flatShading />
          </mesh>
        </group>
      )}

      {/* label */}
      <Html position={[0, h + 1.6, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
        <div
          ref={labelRef}
          style={{ opacity: 0, transition: "opacity 0.3s" }}
          className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium sm:px-3 sm:py-1 sm:text-[12px] shadow-sm backdrop-blur ${
            visited ? "border-accent bg-accent text-paper" : "border-rule bg-paper/90 text-ink"
          }`}
        >
          {visited ? "✓ " : ""}
          {label}
        </div>
      </Html>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* Check-in zone                                                     */
/* ---------------------------------------------------------------- */

export function Zone({ b, visited, progress, accent }: { b: B; visited: boolean; progress: number; accent: string }) {
  const z = zoneOf(b);
  const ring = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ring.current) return;
    const m = ring.current.material as THREE.MeshBasicMaterial;
    m.opacity = visited ? 0.35 : 0.45 + Math.sin(clock.elapsedTime * 3) * 0.25;
    ring.current.scale.setScalar(visited ? 1 : 1 + Math.sin(clock.elapsedTime * 3) * 0.04);
  });
  return (
    <group position={[z.x, 0.04, z.z]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh ref={ring}>
        <ringGeometry args={[ZONE_R - 0.35, ZONE_R, 48]} />
        <meshBasicMaterial color={accent} transparent opacity={0.6} />
      </mesh>
      <mesh>
        <circleGeometry args={[ZONE_R - 0.35, 48]} />
        <meshBasicMaterial color={accent} transparent opacity={visited ? 0.12 : 0.08} />
      </mesh>
      {progress > 0 && (
        <mesh position={[0, 0, 0.01]} rotation={[0, 0, Math.PI / 2]}>
          <ringGeometry args={[ZONE_R + 0.05, ZONE_R + 0.35, 64, 1, 0, progress * Math.PI * 2]} />
          <meshBasicMaterial color={accent} />
        </mesh>
      )}
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* Props                                                             */
/* ---------------------------------------------------------------- */

export function Palm({ x, z }: { x: number; z: number }) {
  const lean = useMemo(() => (Math.sin(x * 12.9 + z * 78.2) * 0.12), [x, z]);
  return (
    <group position={[x, 0, z]} rotation={[lean, x, lean * 0.5]}>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.2, 3.2, 7]} />
        <meshStandardMaterial color="#8a6a48" roughness={1} />
      </mesh>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[0, 3.25, 0]} rotation={[0.9, (i / 7) * Math.PI * 2, 0]} castShadow>
          <boxGeometry args={[0.35, 0.05, 1.9]} />
          <meshStandardMaterial color={i % 2 ? "#3f7d4a" : "#4f9358"} />
        </mesh>
      ))}
    </group>
  );
}

export function Lantern({ x, z, night }: { x: number; z: number; night: boolean }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 2.6, 6]} />
        <meshStandardMaterial color="#3d3a36" />
      </mesh>
      <mesh position={[0, 2.75, 0]}>
        <octahedronGeometry args={[0.28]} />
        <meshStandardMaterial color="#c9a227" emissive="#ffb347" emissiveIntensity={night ? 2.5 : 0.2} />
      </mesh>
      {night && <pointLight position={[0, 2.6, 0]} intensity={14} distance={9} color="#ffb35c" />}
    </group>
  );
}

export function Car({ x, z, rot, color }: { x: number; z: number; rot: number; color: string }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.6, 0.6, 3.4]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 1.05, -0.2]} castShadow>
        <boxGeometry args={[1.4, 0.5, 1.8]} />
        <meshStandardMaterial color="#cfd8dc" metalness={0.2} roughness={0.3} />
      </mesh>
      {[[-0.8, 1.1], [0.8, 1.1], [-0.8, -1.1], [0.8, -1.1]].map(([wx, wz]) => (
        <mesh key={`${wx}${wz}`} position={[wx, 0.3, wz]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 12]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
    </group>
  );
}

export function Minaret({ x, z, night }: { x: number; z: number; night: boolean }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 5.5, 0]} castShadow>
        <boxGeometry args={[2.6, 11, 2.6]} />
        <meshStandardMaterial color="#efe2c8" roughness={0.95} />
      </mesh>
      {[3.5, 7.5, 10.4].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[2.65, 0.35, 2.65]} />
          <meshStandardMaterial color="#1f6f8b" />
        </mesh>
      ))}
      <mesh position={[0, 12, 0]} castShadow>
        <boxGeometry args={[1.5, 2, 1.5]} />
        <meshStandardMaterial color="#efe2c8" emissive="#ffcf7a" emissiveIntensity={night ? 0.6 : 0} />
      </mesh>
      <mesh position={[0, 13.3, 0]}>
        <sphereGeometry args={[0.6, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#3f7d4a" />
      </mesh>
    </group>
  );
}

export function Fountain({ r }: { r: number }) {
  const water = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (water.current) water.current.position.y = 0.52 + Math.sin(clock.elapsedTime * 2) * 0.02;
  });
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[r, r + 0.15, 0.6, 32]} />
        <meshStandardMaterial color="#1f6f8b" />
      </mesh>
      <mesh ref={water} position={[0, 0.52, 0]}>
        <cylinderGeometry args={[r - 0.25, r - 0.25, 0.1, 32]} />
        <meshStandardMaterial color="#7cc6d9" transparent opacity={0.85} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.28, 1.2, 12]} />
        <meshStandardMaterial color="#efe2c8" />
      </mesh>
      <mesh position={[0, 1.75, 0]}>
        <cylinderGeometry args={[0.8, 0.3, 0.25, 20]} />
        <meshStandardMaterial color="#efe2c8" />
      </mesh>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* The scooter                                                       */
/* ---------------------------------------------------------------- */

export function Scooter() {
  return (
    <group>
      {/* wheels */}
      {[0.62, -0.62].map((z) => (
        <mesh key={z} position={[0, 0.28, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.18, 16]} />
          <meshStandardMaterial color="#1d1d1f" />
        </mesh>
      ))}
      {/* deck + body */}
      <mesh position={[0, 0.45, -0.1]} castShadow>
        <boxGeometry args={[0.5, 0.2, 1.2]} />
        <meshStandardMaterial color="#0e6b4f" />
      </mesh>
      <mesh position={[0, 0.72, -0.42]} castShadow>
        <boxGeometry args={[0.56, 0.42, 0.62]} />
        <meshStandardMaterial color="#0e6b4f" />
      </mesh>
      {/* front shield + handlebar */}
      <mesh position={[0, 0.85, 0.52]} rotation={[-0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.5, 0.85, 0.12]} />
        <meshStandardMaterial color="#0e6b4f" />
      </mesh>
      <mesh position={[0, 1.32, 0.42]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.75]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0, 1.05, 0.62]}>
        <sphereGeometry args={[0.09, 10, 10]} />
        <meshStandardMaterial color="#fff6d5" emissive="#fff1b8" emissiveIntensity={1.5} />
      </mesh>
      {/* delivery box */}
      <mesh position={[0, 1.15, -0.62]} castShadow>
        <boxGeometry args={[0.55, 0.45, 0.45]} />
        <meshStandardMaterial color="#c8693f" />
      </mesh>
      {/* rider */}
      <mesh position={[0, 1.38, -0.15]} castShadow>
        <capsuleGeometry args={[0.2, 0.42, 4, 10]} />
        <meshStandardMaterial color="#2e5bba" />
      </mesh>
      <mesh position={[0, 1.95, -0.1]} castShadow>
        <sphereGeometry args={[0.2, 16, 12]} />
        <meshStandardMaterial color="#c99a72" />
      </mesh>
      <mesh position={[0, 2.02, -0.12]} castShadow>
        <sphereGeometry args={[0.235, 16, 12, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshStandardMaterial color="#fbf8f2" />
      </mesh>
    </group>
  );
}
