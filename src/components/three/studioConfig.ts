/**
 * Shared performance caps and monochrome + whisper-pastel studio lighting palette
 * for all lazy React Three Fiber WebGL stages on jazicorn.dev.
 */
export const STUDIO_DPR: [number, number] = [1, 1.75];

export const STUDIO_COLORS = {
  obsidian: '#09090b',
  obsidianElevated: '#141418',
  slateSlab: '#1c1c22',
  chrome: '#e4e4e7',
  chromeBright: '#ffffff',
  wireMuted: '#52525b',
  wireActive: '#a1a1aa',
  rimSakura: '#f5cbe9',
  rimSky: '#bbd8f2',
  signalSakura: '#f5b5e2',
} as const;

export const STUDIO_GL_OPTIONS = {
  alpha: true,
  antialias: true,
  powerPreference: 'high-performance',
} as const;
