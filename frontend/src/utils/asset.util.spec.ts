import { describe, it, expect, vi } from 'vitest';
import {
  getAssetUrl,
  getAudioAssetUrl,
  getBackgroundAssetUrl,
  getGameAssetUrl,
  getImageAssetUrl,
  getRegisteredAssetKeys,
  getVideoAssetUrl,
  hasAsset,
  normalizeAssetPath,
} from './asset.util';

describe('Asset Management Utility', () => {
  it('resolves existing local assets with different extensions (.svg and .png)', () => {
    const svgLogoUrl = getAssetUrl('branding/logo/eduplay-logo.svg');
    const pngHeroUrl = getAssetUrl('images/illustrations/hero.png');
    const gameSvgUrl = getAssetUrl('games/kindergarten/picture-word-match/animals/cat.svg');

    expect(svgLogoUrl).toBeTruthy();
    expect(pngHeroUrl).toBeTruthy();
    expect(gameSvgUrl).toBeTruthy();
    expect(svgLogoUrl).not.toContain('/src/assets/');
  });

  it('handles missing assets safely and supports custom fallback', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(getAssetUrl('games/kindergarten/non-existent.webp')).toBe('');
    expect(
      getAssetUrl('games/kindergarten/non-existent.webp', {
        fallback: '/fallback.svg',
      }),
    ).toBe('/fallback.svg');
    expect(hasAsset('games/kindergarten/non-existent.webp')).toBe(false);

    warnSpy.mockRestore();
  });

  it('normalizes paths with leading slashes, dot-slashes, and backslashes', () => {
    expect(normalizeAssetPath('/branding/logo/eduplay-logo.svg')).toBe(
      'branding/logo/eduplay-logo.svg',
    );
    expect(normalizeAssetPath('./branding/logo/eduplay-logo.svg')).toBe(
      'branding/logo/eduplay-logo.svg',
    );
    expect(normalizeAssetPath('branding\\logo\\eduplay-logo.svg')).toBe(
      'branding/logo/eduplay-logo.svg',
    );

    const direct = getAssetUrl('branding/logo/eduplay-logo.svg');
    const withSlash = getAssetUrl('/branding/logo/eduplay-logo.svg');
    const withDotSlash = getAssetUrl('./branding/logo/eduplay-logo.svg');

    expect(withSlash).toBe(direct);
    expect(withDotSlash).toBe(direct);
  });

  it('returns empty string or fallback when asset path is empty', () => {
    expect(getAssetUrl('')).toBe('');
    expect(getAssetUrl('   ')).toBe('');
    expect(getAssetUrl('', { fallback: '/default.svg' })).toBe('/default.svg');
  });

  it('passes through valid external, data, and blob URLs unchanged', () => {
    const httpsUrl = 'https://cdn.example.com/assets/cat.webp';
    const httpUrl = 'http://localhost:9000/assets/cat.webp';
    const dataUrl = 'data:image/svg+xml;utf8,<svg></svg>';
    const blobUrl = 'blob:http://localhost:5173/1234-5678';

    expect(getAssetUrl(httpsUrl)).toBe(httpsUrl);
    expect(getAssetUrl(httpUrl)).toBe(httpUrl);
    expect(getAssetUrl(dataUrl)).toBe(dataUrl);
    expect(getAssetUrl(blobUrl)).toBe(blobUrl);
  });

  it('resolves category and game helper URLs accurately', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(
      getGameAssetUrl('kindergarten', 'picture-word-match', 'animals/cat.svg'),
    ).toBe(getAssetUrl('games/kindergarten/picture-word-match/animals/cat.svg'));

    expect(getBackgroundAssetUrl('landing', 'hero-pattern.svg')).toBe(
      getAssetUrl('backgrounds/landing/hero-pattern.svg'),
    );

    expect(getImageAssetUrl('illustrations', 'hero.png')).toBe(
      getAssetUrl('images/illustrations/hero.png'),
    );

    expect(getAudioAssetUrl('sound-effects', 'missing.mp3')).toBe('');
    expect(getVideoAssetUrl('missing.mp4')).toBe('');

    warnSpy.mockRestore();
  });

  it('lists registered local assets via getRegisteredAssetKeys and hasAsset', () => {
    const keys = getRegisteredAssetKeys();
    expect(keys).toContain('branding/logo/eduplay-logo.svg');
    expect(keys).toContain('images/illustrations/hero.png');
    expect(hasAsset('branding/logo/eduplay-logo.svg')).toBe(true);
  });
});
