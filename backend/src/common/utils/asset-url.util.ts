export function getAssetUrl(assetKey: string): string {
  const baseUrl = process.env.ASSET_BASE_URL || 'http://localhost:3000/assets';
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = assetKey.replace(/^\/+/, '');
  return `${cleanBase}/${cleanPath}`;
}
