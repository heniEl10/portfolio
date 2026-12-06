import { create } from "zustand";
import { BUILDINGS, START } from "./world";

export type AchievementId = "first" | "replay" | "tamper" | "hello" | "complete";
export type LedgerEntry = { ref: string; id: string; time: string };

type State = {
  started: boolean;
  active: string | null; // building whose panel is open
  visited: string[];
  checking: { id: string; progress: number } | null;
  ledger: LedgerEntry[];
  achievements: AchievementId[];
  toast: AchievementId | null;
  flash: number; // increments to trigger the camera-flash effect
  completeSeen: boolean;
  start: () => void;
  setChecking: (c: State["checking"]) => void;
  checkIn: (id: string, time: string) => void;
  close: () => void;
  unlock: (a: AchievementId) => void;
  clearToast: () => void;
  dismissComplete: () => void;
};

const hex = () => Math.random().toString(16).slice(2, 8);

export const useRide = create<State>((set, get) => ({
  started: false,
  active: null,
  visited: [],
  checking: null,
  ledger: [],
  achievements: [],
  toast: null,
  flash: 0,
  completeSeen: false,
  start: () => set({ started: true }),
  setChecking: (checking) => set({ checking }),
  checkIn: (id, time) => {
    const s = get();
    const first = s.visited.length === 0;
    const visited = s.visited.includes(id) ? s.visited : [...s.visited, id];
    set({
      active: id,
      visited,
      checking: null,
      flash: s.flash + 1,
      ledger: s.visited.includes(id) ? s.ledger : [{ ref: `visit_${hex()}`, id, time }, ...s.ledger],
    });
    if (first) get().unlock("first");
    if (id === "post") get().unlock("hello");
    if (visited.length === BUILDINGS.length) get().unlock("complete");
  },
  close: () => set({ active: null }),
  unlock: (a) => {
    if (get().achievements.includes(a)) return;
    set((s) => ({ achievements: [...s.achievements, a], toast: a }));
  },
  clearToast: () => set({ toast: null }),
  dismissComplete: () => set({ completeSeen: true }),
}));

// Input shared between the DOM (joystick / keyboard) and the 3D loop, kept outside React state.
export const input = {
  keys: new Set<string>(),
  joy: { x: 0, y: 0 }, // screen space, y up
  target: null as null | { x: number; z: number },
};

// Scooter position, written every frame by the 3D loop and read by the camera and labels.
export const player = { x: START.x, z: START.z, heading: START.heading, speed: 0 };
