"use client";
import { ReactLenis } from "lenis/react";
import {
  type ReactNode,
  createContext,
  use,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { type LenisOptions, type VirtualScrollData } from "lenis";
import "lenis/dist/lenis.css";

// --- PRESETS ---
const EASING_PRESETS = {
  linear: (t: number) => t,
  smooth: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  easeInQuad: (t: number) => t * t,
  easeOutQuad: (t: number) => t * (2 - t),
  easeInOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeOutCubic: (t: number) => --t * t * t + 1,
  easeOutQuart: (t: number) => 1 - --t * t * t * t,
  easeOutExpo: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  spring: (t: number) => {
    const s = 1.70158;
    return --t * t * ((s + 1) * t + s) + 1;
  },
  springHeavy: (t: number) => {
    const s = 2.5;
    return --t * t * ((s + 1) * t + s) + 1;
  },
  elastic: (t: number) =>
    t === 0
      ? 0
      : t === 1
        ? 1
        : Math.pow(2, -10 * t) *
            Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) +
          1,
  sine: (t: number) => Math.sin((t * Math.PI) / 2),
  circ: (t: number) => Math.sqrt(1 - Math.pow(t - 1, 2)),
};

const VIRTUAL_PRESETS = {
  vToH: (e: VirtualScrollData) => {
    e.deltaX = e.deltaY;
    e.deltaY = 0;
    return true;
  },
  fast: (e: VirtualScrollData) => {
    e.deltaY *= 2;
    e.deltaX *= 2;
    return true;
  },
  slow: (e: VirtualScrollData) => {
    e.deltaY *= 0.5;
    e.deltaX *= 0.5;
    return true;
  },
  invert: (e: VirtualScrollData) => {
    e.deltaY *= -1;
    e.deltaX *= -1;
    return true;
  },
  shiftOnly: (e: VirtualScrollData) => !!e.event.shiftKey,
  locked: () => false,
  jumpy: (e: VirtualScrollData) => {
    e.deltaY *= 4;
    return true;
  },
  noHorizontal: (e: VirtualScrollData) => {
    e.deltaX = 0;
    return true;
  },
  diagonal: (e: VirtualScrollData) => {
    e.deltaX = e.deltaY;
    return true;
  },
  stealth: (e: VirtualScrollData) => {
    e.deltaY *= 0.1;
    return true;
  },
  htoV: (e: VirtualScrollData) => {
    e.deltaY = e.deltaX;
    e.deltaX = 0;
    return true;
  },
  HtoVtoH: (e: VirtualScrollData) => {
    const tempX = e.deltaX;
    e.deltaX = e.deltaY;
    e.deltaY = tempX;
    return true;
  },
  VtoHtoV: (e: VirtualScrollData) => {
    e.deltaX = e.deltaY;
    return true;
  },
};

// --- TYPES ---
type EasingPresetName = keyof typeof EASING_PRESETS;
type VirtualPresetName = keyof typeof VIRTUAL_PRESETS;

export interface LenisSettings {
  easing?: EasingPresetName | ((t: number) => number);
  virtual?:
    | VirtualPresetName
    | (string & {})
    | ((e: VirtualScrollData) => boolean);
  options?: Omit<LenisOptions, "easing" | "virtualScroll">;
  children?: ReactNode;
}

interface LenisProviderProps extends LenisSettings {
  children: ReactNode;
}

type OverrideEntry = { id: number; settings: LenisSettings };

interface LenisContextType {
  defaultSettings: LenisSettings;
  pushOverride: (id: number, settings: LenisSettings) => void;
  popOverride: (id: number) => void;
}

const LenisContext = createContext<LenisContextType | undefined>(undefined);

let overrideIdCounter = 0;

// --- PROVIDER ---
export function LenisProvider({
  children,
  ...initialProps
}: LenisProviderProps) {
  const [defaultSettings] = useState<LenisSettings>(initialProps);
  const [overrideStack, setOverrideStack] = useState<OverrideEntry[]>([]);

  // FIX 1: Filter out any existing entry with the same ID before pushing.
  // Prevents duplicate entries caused by React Strict Mode double-invoking
  // effects, hot reload re-mounting, or any other edge case that calls
  // pushOverride for an ID that is already in the stack.
  const pushOverride = useCallback((id: number, settings: LenisSettings) => {
    setOverrideStack((prev: OverrideEntry[]) => {
      const withoutOld = prev.filter((e) => e.id !== id);
      return [...withoutOld, { id, settings }];
    });
  }, []);

  const popOverride = useCallback((id: number) => {
    setOverrideStack((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const contextValue = useMemo<LenisContextType>(
    () => ({ defaultSettings, pushOverride, popOverride }),
    [defaultSettings, pushOverride, popOverride],
  );

  const activeSettings = useMemo(
    () =>
      overrideStack.length > 0 && overrideStack[overrideStack.length - 1]
        ? overrideStack[overrideStack.length - 1]!.settings
        : defaultSettings,
    [overrideStack, defaultSettings],
  );

  // FIX 2: Memoize resolved easing/virtual individually so they only
  // recompute when the relevant setting actually changes — not on every
  // render caused by unrelated state updates.
  const resolvedEasing = useMemo(
    () =>
      typeof activeSettings.easing === "string"
        ? EASING_PRESETS[activeSettings.easing as EasingPresetName]
        : activeSettings.easing || EASING_PRESETS.smooth,
    [activeSettings.easing],
  );

  const resolvedVirtual = useMemo(
    () =>
      typeof activeSettings.virtual === "string"
        ? VIRTUAL_PRESETS[activeSettings.virtual as VirtualPresetName]
        : typeof activeSettings.virtual === "function"
          ? activeSettings.virtual
          : undefined,
    [activeSettings.virtual],
  );

  // FIX 3: Memoize the full options object passed to ReactLenis.
  // ReactLenis watches this prop by reference — a new object every render
  // would trigger a full Lenis re-initialisation, causing a scroll position
  // reset and a visible lag spike. A stable reference prevents all of that.
  const lenisOptions: LenisOptions = useMemo(
    () => ({
      duration: 1.2,
      smoothWheel: true,
      syncTouch: true,
      ...activeSettings.options,
      easing: resolvedEasing,
      ...(resolvedVirtual ? { virtualScroll: resolvedVirtual } : {}),
    }),
    [activeSettings.options, resolvedEasing, resolvedVirtual],
  );

  return (
    <LenisContext value={contextValue}>
      <ReactLenis root options={lenisOptions}>
        {children}
      </ReactLenis>
    </LenisContext>
  );
}

// --- OVERRIDE COMPONENT ---
export function LenisOverride({ children, ...settings }: LenisSettings) {
  const context = use(LenisContext);

  const idRef = useRef<number | null>(null);
  if (idRef.current === null) {
    idRef.current = ++overrideIdCounter;
  }

  const settingsRef = useRef<LenisSettings>(settings);
  useEffect(() => {
    settingsRef.current = settings;
  });

  useEffect(() => {
    if (!context) return;
    const uniqueId = idRef.current!;

    context.pushOverride(uniqueId, settingsRef.current);

    return () => {
      context.popOverride(uniqueId);
    };
  }, [context, settings]);

  return <>{children}</>;
}
