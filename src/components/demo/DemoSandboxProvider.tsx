"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type DemoModeContextValue = {
  demoMode: boolean;
  setDemoMode: (enabled: boolean) => void;
  toggleDemoMode: () => void;
};

const DemoModeContext = createContext<DemoModeContextValue | null>(null);

export function DemoSandboxProvider({ children }: { children: ReactNode }) {
  const [demoMode, setDemoMode] = useState(false);

  const value = useMemo<DemoModeContextValue>(
    () => ({
      demoMode,
      setDemoMode,
      toggleDemoMode: () => setDemoMode((current) => !current),
    }),
    [demoMode]
  );

  return (
    <DemoModeContext.Provider value={value}>
      {children}
    </DemoModeContext.Provider>
  );
}

export function useDemoMode() {
  const context = useContext(DemoModeContext);

  if (!context) {
    throw new Error("useDemoMode harus dipakai di dalam DemoSandboxProvider");
  }

  return context;
}
