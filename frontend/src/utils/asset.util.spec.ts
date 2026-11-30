import { describe, it, expect } from 'vitest';
import { getAssetUrl } from './asset.util';

describe('Asset Util - getAssetUrl', () => {
  it('should return asset key joined with base URL', () => {
    const url = getAssetUrl('kindergarten/number-ordering/apple.webp');
    expect(url).toContain('kindergarten/number-ordering/apple.webp');
  });

  it('should return empty string if asset key is empty', () => {
    expect(getAssetUrl('')).toBe('');
  });

  it('should return full URL unchanged if already absolute', () => {
    const absolute = 'https://cdn.example.com/images/cat.png';
    expect(getAssetUrl(absolute)).toBe(absolute);
  });
});
