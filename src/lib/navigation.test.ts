import { describe, expect, it } from 'vite-plus/test';
import {
  formatEasternTime,
  formatWorkCountLabel,
  getChromeShortcut,
  getRouteFooterLabel,
  isShortcutEventEligible,
} from './navigation';

describe('getChromeShortcut', () => {
  it('disables both letter shortcuts without claiming other navigation keys', () => {
    expect(getChromeShortcut('m', false, false)).toBeNull();
    expect(getChromeShortcut('C', false, false)).toBeNull();
    expect(getChromeShortcut('ArrowRight', true, false)).toBeNull();
  });

  it('allows closing the menu but blocks clipboard changes behind it', () => {
    expect(getChromeShortcut('M', true, true)).toBe('menu');
    expect(getChromeShortcut('c', true, true)).toBeNull();
    expect(getChromeShortcut('c', true, false)).toBe('copy');
  });
});

describe('getRouteFooterLabel', () => {
  it('maps known static routes and trailing slashes to uppercase footer labels', () => {
    expect(getRouteFooterLabel('/')).toBe('JAZICORN.DEV — HOME');
    expect(getRouteFooterLabel('/work')).toBe('JAZICORN.DEV — WORK');
    expect(getRouteFooterLabel('/work/')).toBe('JAZICORN.DEV — WORK');
    expect(getRouteFooterLabel('/about')).toBe('JAZICORN.DEV — INFO');
    expect(getRouteFooterLabel('/contact')).toBe('JAZICORN.DEV — CONTACT');
  });

  it('maps case study detail slugs and unknown routes accurately', () => {
    expect(getRouteFooterLabel('/work/vero-archive')).toBe('JAZICORN.DEV — CASE STUDY');
    expect(getRouteFooterLabel('/nonexistent')).toBe('JAZICORN.DEV — 404');
  });
});

describe('isShortcutEventEligible', () => {
  it.each(['isComposing', 'repeat', 'defaultPrevented'] as const)(
    'ignores keyboard events marked %s',
    (flag) => {
      expect(
        isShortcutEventEligible({
          targetTagName: 'BODY',
          isContentEditable: false,
          altKey: false,
          ctrlKey: false,
          metaKey: false,
          [flag]: true,
        }),
      ).toBe(false);
    },
  );

  it('allows plain single-key shortcuts on non-editable targets', () => {
    expect(
      isShortcutEventEligible({
        targetTagName: 'BODY',
        isContentEditable: false,
        altKey: false,
        ctrlKey: false,
        metaKey: false,
      }),
    ).toBe(true);
  });

  it('blocks shortcuts when typing in inputs, contentEditable elements, or holding modifiers', () => {
    expect(
      isShortcutEventEligible({
        targetTagName: 'INPUT',
        isContentEditable: false,
        altKey: false,
        ctrlKey: false,
        metaKey: false,
      }),
    ).toBe(false);

    expect(
      isShortcutEventEligible({
        targetTagName: 'DIV',
        isContentEditable: true,
        altKey: false,
        ctrlKey: false,
        metaKey: false,
      }),
    ).toBe(false);

    expect(
      isShortcutEventEligible({
        targetTagName: 'BODY',
        isContentEditable: false,
        altKey: false,
        ctrlKey: false,
        metaKey: true,
      }),
    ).toBe(false);
  });

  it('blocks shortcuts while an external modal dialog is open and allows them once closed', () => {
    expect(
      isShortcutEventEligible({
        targetTagName: 'BODY',
        isContentEditable: false,
        altKey: false,
        ctrlKey: false,
        metaKey: false,
        hasBlockingModalOpen: true,
      }),
    ).toBe(false);

    expect(
      isShortcutEventEligible({
        targetTagName: 'BODY',
        isContentEditable: false,
        altKey: false,
        ctrlKey: false,
        metaKey: false,
        hasBlockingModalOpen: false,
      }),
    ).toBe(true);
  });
});

describe('formatEasternTime', () => {
  it('formats UTC dates into Eastern standard and daylight 24-hour labels', () => {
    expect(formatEasternTime(new Date('2026-01-15T12:35:00Z'))).toBe('EST 07:35');
    expect(formatEasternTime(new Date('2026-07-15T18:20:00Z'))).toBe('EDT 14:20');
  });
});

describe('formatWorkCountLabel', () => {
  it('omits zero count and zero-pads positive project counts', () => {
    expect(formatWorkCountLabel(0)).toBe('Work');
    expect(formatWorkCountLabel(4)).toBe('Work (04)');
    expect(formatWorkCountLabel(12)).toBe('Work (12)');
  });
});
