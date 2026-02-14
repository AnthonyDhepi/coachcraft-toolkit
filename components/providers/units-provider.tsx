"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { UNIT_STORAGE_KEY, type UnitSystem } from "@/lib/units";

type UnitsContextValue = {
  units: UnitSystem;
  setUnits: (units: UnitSystem) => void;
  toggleUnits: () => void;
};

const UnitsContext = createContext<UnitsContextValue | undefined>(undefined);

export function UnitsProvider({ children }: { children: React.ReactNode }) {
  const [units, setUnitsState] = useState<UnitSystem>("metric");

  useEffect(() => {
    const stored = window.localStorage.getItem(UNIT_STORAGE_KEY) as UnitSystem | null;
    if (stored === "metric" || stored === "imperial") {
      setUnitsState(stored);
    }
  }, []);

  const setUnits = (nextUnits: UnitSystem) => {
    setUnitsState(nextUnits);
    window.localStorage.setItem(UNIT_STORAGE_KEY, nextUnits);
  };

  const toggleUnits = () => {
    setUnits(units === "metric" ? "imperial" : "metric");
  };

  const value = useMemo(() => ({ units, setUnits, toggleUnits }), [units]);

  return <UnitsContext.Provider value={value}>{children}</UnitsContext.Provider>;
}

export function useUnits() {
  const context = useContext(UnitsContext);
  if (!context) {
    throw new Error("useUnits must be used within UnitsProvider");
  }
  return context;
}
