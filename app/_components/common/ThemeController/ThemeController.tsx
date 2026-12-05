'use client';
import { useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';

import { useThemeTokens } from '@/hooks';
import { THEME_CACHE_KEY } from '@/helpers';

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

const COLOR_TRANSITION_MS = 350;

let isViewTransitionRunning = false;

/** Crossfade the whole page while a theme-changing state update is applied. */
const startThemeTransition = (update: () => void) => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || prefersReducedMotion) {
    update();
    return;
  }

  isViewTransitionRunning = true;
  const transition = document.startViewTransition(() => flushSync(update));
  transition.finished.finally(() => {
    isViewTransitionRunning = false;
  });
};

export default function ThemeController() {
  const { isTeamPending, mode, team, tokens } = useThemeTokens();
  const isTeamTheme = mode === 'team' && !!team;
  const hasApplied = useRef(false);
  const transitionTimeout = useRef<number>(undefined);

  useLayoutEffect(() => {
    if (isTeamPending) return;

    const root = document.documentElement;
    const theme = isTeamTheme ? 'team' : mode === 'team' ? 'dark' : mode;
    const vars: Record<string, string> = {};
    if (isTeamTheme) TOKEN_NAMES.forEach(name => (vars[name] = tokens[name].join(' ')));

    const isUnchanged =
      root.dataset.theme === theme &&
      TOKEN_NAMES.every(name => root.style.getPropertyValue(`--${name}`) === (vars[name] ?? ''));

    if (!isUnchanged) {
      if (hasApplied.current && !isViewTransitionRunning) {
        root.classList.add('theme-transition');
        window.clearTimeout(transitionTimeout.current);
        transitionTimeout.current = window.setTimeout(
          () => root.classList.remove('theme-transition'),
          COLOR_TRANSITION_MS,
        );
      }

      root.dataset.theme = theme;
      TOKEN_NAMES.forEach(name => {
        if (vars[name]) root.style.setProperty(`--${name}`, vars[name]);
        else root.style.removeProperty(`--${name}`);
      });

      try {
        localStorage.setItem(THEME_CACHE_KEY, JSON.stringify({ theme, vars }));
      } catch {}
    }

    hasApplied.current = true;
  }, [isTeamPending, isTeamTheme, mode, tokens]);

  return null;
}

export { startThemeTransition };
