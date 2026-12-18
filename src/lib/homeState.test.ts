import { describe, expect, it } from 'vite-plus/test';
import { formatCoordinateValue, formatProjectIndex, toggleExpandedSlug } from './homeState';

describe('toggleExpandedSlug', () => {
  it('expands a collapsed slug, switches to a different slug, and collapses the active slug', () => {
    expect(toggleExpandedSlug(null, 'alpha')).toBe('alpha');
    expect(toggleExpandedSlug('alpha', 'beta')).toBe('beta');
    expect(toggleExpandedSlug('beta', 'beta')).toBeNull();
  });
});

describe('formatProjectIndex', () => {
  it('formats zero-based indices into 1-based editorial labels and guards invalid numbers', () => {
    expect(formatProjectIndex(0)).toBe('A — 1');
    expect(formatProjectIndex(3)).toBe('A — 4');
    expect(formatProjectIndex(-2)).toBe('A — 1');
    expect(formatProjectIndex(Number.NaN)).toBe('A — 1');
  });
});

describe('formatCoordinateValue', () => {
  it('rounds, clamps, and zero-pads viewport coordinates for telemetry readouts', () => {
    expect(formatCoordinateValue(0)).toBe('0000');
    expect(formatCoordinateValue(842.4)).toBe('0842');
    expect(formatCoordinateValue(-15)).toBe('0000');
    expect(formatCoordinateValue(12500)).toBe('9999');
    expect(formatCoordinateValue(Number.NaN)).toBe('0000');
  });
});
