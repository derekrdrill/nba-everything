import { NBASelectedMode, NBATeam } from '@/types';

type RGB = [number, number, number];

type ThemeTokens = {
  bg: RGB;
  surface: RGB;
  'surface-2': RGB;
  border: RGB;
  text: RGB;
  muted: RGB;
  accent: RGB;
  'accent-fg': RGB;
  win: RGB;
  loss: RGB;
};

const THEME_TOKENS: Record<'light' | 'dark', ThemeTokens> = {
  light: {
    bg: [246, 247, 249],
    surface: [255, 255, 255],
    'surface-2': [240, 242, 245],
    border: [226, 229, 235],
    text: [15, 18, 25],
    muted: [104, 112, 125],
    accent: [37, 99, 235],
    'accent-fg': [255, 255, 255],
    win: [22, 163, 74],
    loss: [220, 38, 38],
  },
  dark: {
    bg: [10, 12, 16],
    surface: [19, 22, 28],
    'surface-2': [28, 32, 40],
    border: [40, 45, 55],
    text: [236, 238, 242],
    muted: [145, 152, 165],
    accent: [96, 165, 250],
    'accent-fg': [10, 12, 16],
    win: [74, 222, 128],
    loss: [248, 113, 113],
  },
};

const BLACK: RGB = [0, 0, 0];
const WHITE: RGB = [255, 255, 255];

const hexToRgb = (hex?: string): RGB => {
  const clean = (hex ?? '').replace('#', '');
  if (clean.length !== 6) return [128, 128, 128];
  return [0, 2, 4].map(i => parseInt(clean.slice(i, i + 2), 16)) as RGB;
};

const rgbToCss = (rgb: RGB, alpha = 1) =>
  alpha === 1 ? `rgb(${rgb.join(' ')})` : `rgb(${rgb.join(' ')} / ${alpha})`;

const mix = (a: RGB, b: RGB, amountOfB: number): RGB =>
  a.map((channel, i) => Math.round(channel + (b[i] - channel) * amountOfB)) as RGB;

const luminance = ([r, g, b]: RGB) => {
  const [lr, lg, lb] = [r, g, b].map(channel => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
};

const contrast = (a: RGB, b: RGB) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const saturation = ([r, g, b]: RGB) => {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
};

const getTeamColors = (team?: Pick<NBATeam, 'colors'>) =>
  [team?.colors?.primary, team?.colors?.secondary, team?.colors?.tertiary]
    .filter((hex): hex is string => !!hex)
    .map(hexToRgb);

/** The team's most "identity" color: the most saturated of its brand colors. */
const getTeamBrandColor = (team?: Pick<NBATeam, 'colors'>): RGB => {
  const colors = getTeamColors(team);
  if (!colors.length) return THEME_TOKENS.light.accent;
  const saturated = colors.filter(color => saturation(color) > 0.25);
  return saturated[0] ?? colors[0];
};

/** A brand color that reads well against the given background. */
const getTeamColorOn = (team: Pick<NBATeam, 'colors'> | undefined, background: RGB): RGB => {
  const colors = getTeamColors(team);
  const readable = colors.find(color => contrast(color, background) >= 3);
  if (readable) return readable;
  return luminance(background) > 0.4 ? mix(getTeamBrandColor(team), BLACK, 0.4) : WHITE;
};

const colorDistance = (a: RGB, b: RGB) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Readable colors for two teams on the same background, kept visually distinct from each other. */
const getMatchupColors = (
  away: Pick<NBATeam, 'colors'> | undefined,
  home: Pick<NBATeam, 'colors'> | undefined,
  background: RGB,
): [RGB, RGB] => {
  const awayColor = getTeamColorOn(away, background);
  const homeOptions = getTeamColors(home).filter(color => contrast(color, background) >= 2);
  const homeColor =
    homeOptions.find(color => colorDistance(color, awayColor) > 120) ??
    (luminance(background) > 0.4 ? [110, 116, 128] : [190, 196, 206]);
  return [awayColor, homeColor as RGB];
};

const getTeamTokens = (team: Pick<NBATeam, 'colors'>): ThemeTokens => {
  const brand = getTeamBrandColor(team);
  const base = saturation(brand) > 0.25 ? brand : [40, 44, 52];
  const bg = mix(base as RGB, BLACK, 0.86);
  const accent = getTeamColorOn(team, bg);

  return {
    ...THEME_TOKENS.dark,
    bg,
    surface: mix(base as RGB, BLACK, 0.78),
    'surface-2': mix(base as RGB, BLACK, 0.7),
    border: mix(base as RGB, BLACK, 0.58),
    text: [244, 245, 247],
    muted: mix(WHITE, base as RGB, 0.45),
    accent,
    'accent-fg': luminance(accent) > 0.4 ? [10, 12, 16] : WHITE,
  };
};

const getThemeTokens = ({ mode, team }: { mode: NBASelectedMode; team?: NBATeam }) => {
  if (mode === 'team' && team) return getTeamTokens(team);
  return THEME_TOKENS[mode === 'dark' || mode === 'team' ? 'dark' : 'light'];
};

/** Resolve a theme token to a CSS color string (for SVG/chart props that can't use CSS vars). */
const tokenColor = (tokens: ThemeTokens, name: keyof ThemeTokens, alpha?: number) =>
  rgbToCss(tokens[name], alpha);

const THEME_CACHE_KEY = 'nba-everything-theme';

/** Runs before first paint so the page starts in the last applied theme instead of flashing light. */
const THEME_BOOTSTRAP_SCRIPT = `try{var t=JSON.parse(localStorage.getItem('${THEME_CACHE_KEY}'));if(t){var r=document.documentElement;r.dataset.theme=t.theme;for(var k in t.vars)r.style.setProperty('--'+k,t.vars[k])}}catch(e){}`;

export {
  THEME_BOOTSTRAP_SCRIPT,
  THEME_CACHE_KEY,
  THEME_TOKENS,
  contrast,
  getTeamBrandColor,
  getMatchupColors,
  getTeamColorOn,
  getThemeTokens,
  hexToRgb,
  luminance,
  mix,
  rgbToCss,
  tokenColor,
};
export type { RGB, ThemeTokens };
