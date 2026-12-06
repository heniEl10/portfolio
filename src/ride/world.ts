// Layout of the neighborhood. Units are meters; y is up.
// Two roads cross at the origin (a roundabout with a fountain sits there).

export type Facing = "n" | "s" | "e" | "w"; // direction the shop front faces

export type Building = {
  id: string; // project slug, or "school" / "post"
  x: number;
  z: number;
  w: number; // along the street
  d: number; // depth
  h: number;
  facing: Facing;
  wall: string;
  accent: string; // awning / door color
  kind: "shop" | "school" | "post";
};

export const ROAD_WIDTH = 6;
export const WORLD = 27; // half-size of the playable area
export const FOUNTAIN_R = 2.4;

export const BUILDINGS: Building[] = [
  // north side of the avenue, fronts face south (+z)
  { id: "payment-gateway", x: -17, z: -8, w: 7, d: 6, h: 4.6, facing: "s", wall: "#f7f3ec", accent: "#0e6b4f", kind: "shop" },
  { id: "field-agents-app", x: -8, z: -8, w: 6, d: 6, h: 3.8, facing: "s", wall: "#f0d6b0", accent: "#2e5bba", kind: "shop" },
  { id: "voice-ai-training", x: 8, z: -8, w: 6, d: 6, h: 4.2, facing: "s", wall: "#ecc7ad", accent: "#c8693f", kind: "shop" },
  { id: "elderreact", x: 17, z: -8, w: 6, d: 6, h: 3.6, facing: "s", wall: "#dfe6ee", accent: "#7a4fa3", kind: "shop" },
  // south side, fronts face north (-z)
  { id: "cvjob", x: -17, z: 8, w: 6, d: 6, h: 3.6, facing: "n", wall: "#f2dfc2", accent: "#e0a526", kind: "shop" },
  { id: "call-evaluation", x: -8, z: 8, w: 6, d: 6, h: 4, facing: "n", wall: "#e9c9b5", accent: "#1f8a8a", kind: "shop" },
  { id: "resource-management", x: 8, z: 8, w: 6, d: 6, h: 3.4, facing: "n", wall: "#f7f3ec", accent: "#b6423a", kind: "shop" },
  { id: "training-management", x: 17, z: 8, w: 6, d: 6, h: 3.6, facing: "n", wall: "#efd9b8", accent: "#4a7a3a", kind: "shop" },
  // ends of the cross street
  { id: "school", x: 0, z: -21, w: 10, d: 6, h: 5.2, facing: "s", wall: "#f1e1c4", accent: "#2e5bba", kind: "school" },
  { id: "post", x: 0, z: 21, w: 8, d: 5, h: 4.2, facing: "n", wall: "#f7f0e2", accent: "#e0a526", kind: "post" },
];

export function frontVector(f: Facing): [number, number] {
  return f === "s" ? [0, 1] : f === "n" ? [0, -1] : f === "e" ? [1, 0] : [-1, 0];
}

/** Rotation (around y) that turns a model built facing +z toward its facing. */
export function facingRotation(f: Facing): number {
  return f === "s" ? 0 : f === "n" ? Math.PI : f === "e" ? Math.PI / 2 : -Math.PI / 2;
}

/** The glowing check-in spot in front of each building's door. */
export function zoneOf(b: Building): { x: number; z: number } {
  const [fx, fz] = frontVector(b.facing);
  return { x: b.x + fx * (b.d / 2 + 1.7), z: b.z + fz * (b.d / 2 + 1.7) };
}

export const ZONE_R = 1.5;

// Decorative props (positions only; colliders listed separately).
export const PALMS: [number, number][] = [
  [-22, -3.8], [-12.5, -3.8], [-3.8, -3.8], [12.5, -3.8], [22, -3.8],
  [-22, 3.8], [-12.5, 3.8], [3.8, 3.8], [12.5, 3.8], [22, 3.8],
  [-3.8, -13], [3.8, -13], [-3.8, 13], [3.8, 13],
];
export const LANTERNS: [number, number][] = [[-12.5, -3.4], [12.5, 3.4], [-3.4, 12.5], [3.4, -12.5], [-22, 3.4], [22, -3.4]];
export const CARS: { x: number; z: number; rot: number; color: string }[] = [
  { x: -21, z: 1.6, rot: Math.PI / 2, color: "#d9a441" },
  { x: 14, z: -1.6, rot: -Math.PI / 2, color: "#3d6fb6" },
  { x: 1.6, z: 15.5, rot: 0, color: "#c8693f" },
];
export const MINARET = { x: 22, z: -20 };

/** Axis-aligned boxes the scooter can't drive through. */
export type Box = { minX: number; maxX: number; minZ: number; maxZ: number };

export const COLLIDERS: Box[] = [
  ...BUILDINGS.map((b) => {
    const horizontal = b.facing === "n" || b.facing === "s";
    const hw = (horizontal ? b.w : b.d) / 2;
    const hd = (horizontal ? b.d : b.w) / 2;
    return { minX: b.x - hw, maxX: b.x + hw, minZ: b.z - hd, maxZ: b.z + hd };
  }),
  ...CARS.map((c) => {
    const along = Math.abs(Math.sin(c.rot)) > 0.5; // car pointing along x
    return along
      ? { minX: c.x - 1.9, maxX: c.x + 1.9, minZ: c.z - 0.9, maxZ: c.z + 0.9 }
      : { minX: c.x - 0.9, maxX: c.x + 0.9, minZ: c.z - 1.9, maxZ: c.z + 1.9 };
  }),
  ...PALMS.map(([x, z]) => ({ minX: x - 0.35, maxX: x + 0.35, minZ: z - 0.35, maxZ: z + 0.35 })),
  { minX: MINARET.x - 1.6, maxX: MINARET.x + 1.6, minZ: MINARET.z - 1.6, maxZ: MINARET.z + 1.6 },
];

export const START = { x: -3, z: 3.2, heading: -Math.PI / 2 };
