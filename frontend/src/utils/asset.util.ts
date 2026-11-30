import { ENV } from '../config/env.config';

/**
 * Returns full URL for a static multimedia asset hosted on CDN/Storage.
 * Example usage: getAssetUrl("kindergarten/number-ordering/objects/apple.webp")
 */
export function getAssetUrl(assetKey: string): string {
  if (!assetKey) return '';
  if (assetKey.startsWith('http://') || assetKey.startsWith('https://')) {
    return assetKey;
  }
  const cleanBase = ENV.ASSET_BASE_URL.replace(/\/+$/, '');
  const cleanPath = assetKey.replace(/^\/+/, '');
  return `${cleanBase}/${cleanPath}`;
}
