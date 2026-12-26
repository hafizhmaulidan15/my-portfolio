'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { detectRegion, type Region } from '@/lib/region';

type RegionContextValue = {
  region: Region;
  setRegion: (region: Region) => void;
  isDetected: boolean;
};

const STORAGE_KEY = 'portfolio_region';
const RegionContext = createContext<RegionContextValue | null>(null);

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [region, setRegionState] = useState<Region>('ID');
  const [isDetected, setIsDetected] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'AU' || saved === 'NZ' || saved === 'ID' || saved === 'INTL') {
        setRegionState(saved);
        setIsDetected(false); // manual override, not auto-detected
      } else {
        const detected = detectRegion();
        setRegionState(detected);
        setIsDetected(true);
      }
    } catch {
      const detected = detectRegion();
      setRegionState(detected);
      setIsDetected(true);
    }
  }, []);

  const setRegion = useCallback((next: Region) => {
    setRegionState(next);
    setIsDetected(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures.
    }
  }, []);

  const value = useMemo(
    () => ({ region, setRegion, isDetected }),
    [region, setRegion, isDetected]
  );

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion() {
  const context = useContext(RegionContext);
  if (!context) {
    throw new Error('useRegion must be used inside <RegionProvider>');
  }
  return context;
}
