import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MasteryStatus } from '../types';

export interface RecallEntry {
  id: string;
  label: string;
  nextDue: number; // epoch ms
  intervalDays: number;
}

interface AtlasState {
  dark: boolean;
  progress: Record<string, MasteryStatus>;
  flaggedTraps: string[];
  prereqResults: Record<string, boolean>;
  recallQueue: RecallEntry[];
  toggleDark: () => void;
  cycleMastery: (noteId: string) => MasteryStatus;
  setMastery: (noteId: string, status: MasteryStatus) => void;
  toggleTrap: (trapId: string) => void;
  setPrereqResult: (id: string, passed: boolean) => void;
  scheduleRecall: (id: string, label: string, days?: number) => void;
  completeRecall: (id: string) => void;
  importState: (raw: Partial<Pick<AtlasState, 'progress' | 'flaggedTraps' | 'prereqResults' | 'recallQueue'>>) => void;
}

const CYCLE: MasteryStatus[] = ['none', 'learning', 'practiced', 'mastered'];
const DAY_MS = 86_400_000;

export const useAtlasStore = create<AtlasState>()(
  persist(
    (set, get) => ({
      dark: false,
      progress: {},
      flaggedTraps: [],
      prereqResults: {},
      recallQueue: [
        {
          id: 'ch03-vectors-resolution',
          label: 'Ch 3 · Split vector when θ touches y-axis (cos vs sin)',
          nextDue: Date.now() - 1000,
          intervalDays: 1,
        },
        {
          id: 'ch03-projectile-apex',
          label: 'Ch 3 · Projectile apex: vᵧ = 0, vₓ = u cos θ, a = g ↓',
          nextDue: Date.now() + 2 * DAY_MS,
          intervalDays: 3,
        },
      ],
      toggleDark: () => set((s) => ({ dark: !s.dark })),
      cycleMastery: (noteId) => {
        const cur = get().progress[noteId] || 'none';
        const next = CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length];
        set((s) => {
          const copy = { ...s.progress };
          if (next === 'none') delete copy[noteId];
          else copy[noteId] = next;
          return { progress: copy };
        });
        return next;
      },
      setMastery: (noteId, status) =>
        set((s) => {
          const copy = { ...s.progress };
          if (status === 'none') delete copy[noteId];
          else copy[noteId] = status;
          return { progress: copy };
        }),
      toggleTrap: (trapId) =>
        set((s) => ({
          flaggedTraps: s.flaggedTraps.includes(trapId)
            ? s.flaggedTraps.filter((x) => x !== trapId)
            : [...s.flaggedTraps, trapId],
        })),
      setPrereqResult: (id, passed) =>
        set((s) => ({ prereqResults: { ...s.prereqResults, [id]: passed } })),
      scheduleRecall: (id, label, days = 1) =>
        set((s) => {
          const filtered = s.recallQueue.filter((r) => r.id !== id);
          return {
            recallQueue: [
              ...filtered,
              { id, label, nextDue: Date.now() + days * DAY_MS, intervalDays: days },
            ],
          };
        }),
      completeRecall: (id) =>
        set((s) => ({
          recallQueue: s.recallQueue.map((r) => {
            if (r.id !== id) return r;
            const nextDays = r.intervalDays <= 1 ? 3 : r.intervalDays <= 3 ? 7 : r.intervalDays <= 7 ? 21 : 45;
            return { ...r, intervalDays: nextDays, nextDue: Date.now() + nextDays * DAY_MS };
          }),
        })),
      importState: (raw) =>
        set((s) => ({
          progress: raw.progress ?? s.progress,
          flaggedTraps: raw.flaggedTraps ?? s.flaggedTraps,
          prereqResults: raw.prereqResults ?? s.prereqResults,
          recallQueue: raw.recallQueue ?? s.recallQueue,
        })),
    }),
    { name: 'ncert-atlas-v2-store' }
  )
);
