import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type Colorway = 'purple' | 'cyan' | 'matrix' | 'orange' | 'pink' | 'ocean' | 'red' | 'light';
export type ClickTargetSize = 'small' | 'medium' | 'large';
export type ClickType = 'normal' | 'jitter' | 'butterfly' | 'drag';

interface ThemeContextProps {
  colorway: Colorway;
  setColorway: (c: Colorway) => void;
  clickTargetSize: ClickTargetSize;
  setClickTargetSize: (s: ClickTargetSize) => void;
  clickType: ClickType;
  setClickType: (t: ClickType) => void;
  cpsTarget: number;
  setCpsTarget: (t: number) => void;
  soundEnabled: boolean;
  setSoundEnabled: (e: boolean) => void;
  particlesEnabled: boolean;
  setParticlesEnabled: (e: boolean) => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [colorway, setColorway] = useState<Colorway>('purple');
  // persist colorway across renders (light mode needs dark class removed)
  const [clickTargetSize, setClickTargetSize] = useState<ClickTargetSize>('medium');
  const [clickType, setClickType] = useState<ClickType>('normal');
  const [cpsTarget, setCpsTarget] = useState<number>(12);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [particlesEnabled, setParticlesEnabled] = useState<boolean>(true);

  useEffect(() => {
    // Ensure dark mode is active on root
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        colorway,
        setColorway,
        clickTargetSize,
        setClickTargetSize,
        clickType,
        setClickType,
        cpsTarget,
        setCpsTarget,
        soundEnabled,
        setSoundEnabled,
        particlesEnabled,
        setParticlesEnabled,
      }}
    >
      <div className={`theme-${colorway} min-h-[100dvh] w-full text-foreground`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
