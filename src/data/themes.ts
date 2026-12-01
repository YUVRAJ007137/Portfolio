export type ThemeId = 'alabaster' | 'copper' | 'emerald' | 'cobalt' | 'amber' | 'violet';

export interface ThemeTokens {
  readonly bg: string;
  readonly surface: string;
  readonly text: string;
  readonly muted: string;
  readonly accent: string;
  readonly accent2: string;
}

export interface ThemeDefinition {
  readonly id: ThemeId;
  readonly name: string;
  readonly shortCode: string;
  readonly detentDeg: number;
  readonly mood: string;
  readonly mode: 'light' | 'dark';
  readonly rgb: readonly [number, number, number];
  readonly swatches: readonly [string, string, string];
  readonly metaColor: string;
  readonly accentOn: string;
  readonly hudExposure: string;
  readonly tokens: ThemeTokens;
}

export const THEME_STORAGE_KEY = 'yc_theme_v2';
export const DEFAULT_DARK_THEME_ID: ThemeId = 'copper';
export const DEFAULT_LIGHT_THEME_ID: ThemeId = 'alabaster';
export const DEFAULT_THEME_ID: ThemeId = DEFAULT_DARK_THEME_ID;

// 6 Mode Dial detents spaced evenly at 60deg around top plate (D, E, J, M, C, U)
export const themes: readonly ThemeDefinition[] = [
  {
    id: 'alabaster',
    name: 'Daylight Studio',
    shortCode: 'D',
    detentDeg: 0,
    mood: 'Crisp High-Contrast Light',
    mode: 'light',
    rgb: [5, 150, 105],
    swatches: ['#F6F7F6', '#059669', '#0E1114'],
    metaColor: '#f6f7f6',
    accentOn: '#ffffff',
    hudExposure: '1/250  F8  ISO 100',
    tokens: {
      bg: '#f6f7f6',
      surface: '#ffffff',
      text: '#0f172a',
      muted: '#475569',
      accent: '#059669',
      accent2: '#047857',
    },
  },
  {
    id: 'copper',
    name: 'Ember Studio',
    shortCode: 'E',
    detentDeg: 60,
    mood: 'Warm Obsidian & Blush',
    mode: 'dark',
    rgb: [232, 96, 46],
    swatches: ['#000000', '#E8602E', '#FFF3EF'],
    metaColor: '#000000',
    accentOn: '#ffffff',
    hudExposure: '1/500  F2.0  ISO 200',
    tokens: {
      bg: '#000000',
      surface: '#0c0c0e',
      text: '#ffffff',
      muted: '#a1a1aa',
      accent: '#e8602e',
      accent2: '#ff8f66',
    },
  },
  {
    id: 'emerald',
    name: 'Obsidian Jade',
    shortCode: 'J',
    detentDeg: 120,
    mood: 'AI & Computer Vision',
    mode: 'dark',
    rgb: [16, 185, 129],
    swatches: ['#07080A', '#10B981', '#F2F4F3'],
    metaColor: '#07080a',
    accentOn: '#03150e',
    hudExposure: '1/250  F2.0  ISO 320',
    tokens: {
      bg: '#07080a',
      surface: '#0d0f12',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#10b981',
      accent2: '#34d399',
    },
  },
  {
    id: 'cobalt',
    name: 'Midnight Cobalt',
    shortCode: 'M',
    detentDeg: 180,
    mood: 'Aerospace Dark & Ice',
    mode: 'dark',
    rgb: [59, 130, 246],
    swatches: ['#050811', '#3B82F6', '#EEF4FF'],
    metaColor: '#050811',
    accentOn: '#ffffff',
    hudExposure: '1/160  F1.8  ISO 800',
    tokens: {
      bg: '#050811',
      surface: '#0b1120',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#3b82f6',
      accent2: '#60a5fa',
    },
  },
  {
    id: 'amber',
    name: 'Carbon Gold',
    shortCode: 'C',
    detentDeg: 240,
    mood: 'Editorial Noir & Gold',
    mode: 'dark',
    rgb: [245, 158, 11],
    swatches: ['#090806', '#F59E0B', '#FBF6EC'],
    metaColor: '#090806',
    accentOn: '#181002',
    hudExposure: '1/125  F2.8  ISO 400',
    tokens: {
      bg: '#090806',
      surface: '#12100c',
      text: '#fefce8',
      muted: '#a8a29e',
      accent: '#f59e0b',
      accent2: '#fbbf24',
    },
  },
  {
    id: 'violet',
    name: 'Ultraviolet Lab',
    shortCode: 'U',
    detentDeg: 300,
    mood: 'Research Dark & Iris',
    mode: 'dark',
    rgb: [139, 92, 246],
    swatches: ['#08060F', '#8B5CF6', '#F4F0FF'],
    metaColor: '#08060f',
    accentOn: '#ffffff',
    hudExposure: '1/60  F1.4  ISO 1600',
    tokens: {
      bg: '#08060f',
      surface: '#100d1d',
      text: '#faf5ff',
      muted: '#a1a1aa',
      accent: '#8b5cf6',
      accent2: '#a78bfa',
    },
  },
];

const THEME_ALIASES: Record<string, ThemeId> = {
  dark: DEFAULT_DARK_THEME_ID,
  light: DEFAULT_LIGHT_THEME_ID,
  daylight: 'alabaster',
  'carbon-gold': 'amber',
  ultraviolet: 'violet',
};

export function isThemeId(value: string | null | undefined): value is ThemeId {
  if (!value) return false;
  return themes.some((t) => t.id === value);
}

export function normalizeThemeId(value: string | null | undefined): ThemeId | null {
  if (!value) return null;
  if (isThemeId(value)) return value;
  const alias = THEME_ALIASES[value];
  return alias ?? null;
}

export function getThemeById(id: string | null | undefined): ThemeDefinition {
  const normalized = normalizeThemeId(id);
  const found = normalized ? themes.find((t) => t.id === normalized) : undefined;
  return found ?? themes.find((t) => t.id === DEFAULT_THEME_ID) ?? themes[0];
}

export function resolveInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME_ID;
  try {
    const attrTheme = normalizeThemeId(document.documentElement.getAttribute('data-theme'));
    const saved = normalizeThemeId(window.localStorage.getItem(THEME_STORAGE_KEY));
    if (saved) return saved;
    if (attrTheme) return attrTheme;
    const prefersLight =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? DEFAULT_LIGHT_THEME_ID : DEFAULT_DARK_THEME_ID;
  } catch {
    return DEFAULT_THEME_ID;
  }
}
