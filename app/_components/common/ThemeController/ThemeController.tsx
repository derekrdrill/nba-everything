'use client';
import { useEffect } from 'react';

import { useThemeTokens } from '@/hooks';

const TOKEN_NAMES = [
  'bg',
  'surface',
  'surface-2',
  'border',
  'text',
  'muted',
  'accent',
  'accent-fg',
  'win',
  'loss',
] as const;

export default function ThemeController() {
  const { mode, team, tokens } = useThemeTokens();
  const isTeamTheme = mode === 'team' && !!team;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = isTeamTheme ? 'team' : mode === 'team' ? 'dark' : mode;

    TOKEN_NAMES.forEach(name => {
      if (isTeamTheme) {
        root.style.setProperty(`--${name}`, tokens[name].join(' '));
      } else {
        root.style.removeProperty(`--${name}`);
      }
    });
  }, [isTeamTheme, mode, tokens]);

  return null;
}
