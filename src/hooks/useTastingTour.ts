import { useState, useMemo } from 'react';
import { themes } from '../themes';
import { tastings } from '../data/tastings';
import type { Theme } from '../themes';
import type { Tasting } from '../data/tastings';

export const useTastingTour = () => {
  const themeKeys = Object.keys(themes);
  const [themeIndex, setThemeIndex] = useState(0);

  const cycleTheme = () => {
    setThemeIndex((prevIndex) => (prevIndex + 1) % themeKeys.length);
  };

  const currentTheme: Theme = themes[themeKeys[themeIndex]];

  const filteredTastings = useMemo(() => {
    if (currentTheme.name === 'all') {
      return tastings;
    }
    return tastings.filter(tasting => tasting.category === currentTheme.name);
  }, [currentTheme]);

  return {
    currentTheme,
    cycleTheme,
    filteredTastings,
  };
};
