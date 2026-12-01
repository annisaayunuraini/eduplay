/**
 * EduPlay Frontend Environment Configuration
 */
export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
  /**
   * Reserved for future CDN migration when deploying to production.
   * During local development & prototyping, assets are bundled from src/assets.
   */
  ASSET_BASE_URL: import.meta.env.VITE_ASSET_BASE_URL || '',
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
};
