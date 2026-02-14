"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import { UNIT_STORAGE_KEY, type UnitSystem } from "@/lib/units";

type UnitsContextValue = {
  units: UnitSystem;
  setUnits: (units: UnitSystem) => void;
  toggleUnits: () => void;
};

const UnitsContext = createContext<UnitsContextValue | undefined>(undefined);

export function UnitsProvider({ children }: { children: React.ReactNode }) {
  const [units, setUnitsState] = useState<UnitSystem>(() => {
    if (typeof window === "undefined") {
      return "metric";
    }
    const stored = window.localStorage.getItem(UNIT_STORAGE_KEY) as UnitSystem | null;
    return stored === "metric" || stored === "imperial" ? stored : "metric";
  });

  const setUnits = useCallback((nextUnits: UnitSystem) => {
    setUnitsState(nextUnits);
    window.localStorage.setItem(UNIT_STORAGE_KEY, nextUnits);
  }, []);

  const toggleUnits = useCallback(() => {
    setUnits(units === "metric" ? "imperial" : "metric");
  }, [setUnits, units]);

  const value = useMemo(() => ({ units, setUnits, toggleUnits }), [setUnits, toggleUnits, units]);

  return <UnitsContext.Provider value={value}>{children}</UnitsContext.Provider>;
}

export function useUnits() {
  const context = useContext(UnitsContext);
  if (!context) {
    throw new Error("useUnits must be used within UnitsProvider");
  }
  return context;
}
