"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { findFinish, hardwareFinishes } from "@/data/content";
import { defaultFinish, type KitchenFinish } from "@/lib/finish";

const STORAGE_KEY = "sahyadri-finish-selection";

type StoredFinish = {
  frontsId: string;
  worktopId: string;
  hardwareId: string;
  gloss: boolean;
};

type FinishSnapshot = {
  pick: KitchenFinish;
  hasCustomized: boolean;
};

const DEFAULT_SNAPSHOT: FinishSnapshot = {
  pick: defaultFinish,
  hasCustomized: false,
};

let cachedClientSnapshot: FinishSnapshot | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function readFromStorage(): FinishSnapshot {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<StoredFinish>;
    const fronts = parsed.frontsId ? findFinish(parsed.frontsId) : undefined;
    const worktop = parsed.worktopId ? findFinish(parsed.worktopId) : undefined;
    const hardware = parsed.hardwareId
      ? hardwareFinishes.find((h) => h.id === parsed.hardwareId)
      : undefined;
    if (fronts && worktop && hardware) {
      return {
        pick: {
          fronts,
          worktop,
          hardware,
          gloss: Boolean(parsed.gloss),
        },
        hasCustomized: true,
      };
    }
  } catch {
    // Ignore storage or JSON errors
  }
  return DEFAULT_SNAPSHOT;
}

function saveToStorage(pick: KitchenFinish) {
  try {
    const payload: StoredFinish = {
      frontsId: pick.fronts.id,
      worktopId: pick.worktop.id,
      hardwareId: pick.hardware.id,
      gloss: pick.gloss,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): FinishSnapshot {
  if (cachedClientSnapshot === null) {
    cachedClientSnapshot = readFromStorage();
  }
  return cachedClientSnapshot;
}

function getServerSnapshot(): FinishSnapshot {
  return DEFAULT_SNAPSHOT;
}

type FinishContextValue = {
  pick: KitchenFinish;
  hasCustomized: boolean;
  setPick: (next: KitchenFinish) => void;
  updatePick: (patch: Partial<KitchenFinish>) => void;
  clearCustomized: () => void;
};

const FinishContext = createContext<FinishContextValue | null>(null);

export function FinishProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPick = useCallback((next: KitchenFinish) => {
    cachedClientSnapshot = { pick: next, hasCustomized: true };
    saveToStorage(next);
    notify();
  }, []);

  const updatePick = useCallback((patch: Partial<KitchenFinish>) => {
    const current = getSnapshot().pick;
    const next = { ...current, ...patch };
    cachedClientSnapshot = { pick: next, hasCustomized: true };
    saveToStorage(next);
    notify();
  }, []);

  const clearCustomized = useCallback(() => {
    cachedClientSnapshot = {
      pick: getSnapshot().pick,
      hasCustomized: false,
    };
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    notify();
  }, []);

  return (
    <FinishContext.Provider
      value={{
        pick: snapshot.pick,
        hasCustomized: snapshot.hasCustomized,
        setPick,
        updatePick,
        clearCustomized,
      }}
    >
      {children}
    </FinishContext.Provider>
  );
}

export function useFinish() {
  const ctx = useContext(FinishContext);
  if (!ctx) {
    throw new Error("useFinish must be used inside FinishProvider");
  }
  return ctx;
}
