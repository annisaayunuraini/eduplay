/**
 * EduPlay Frontend Environment Configuration & Validation
 */
export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
  ASSET_BASE_URL: import.meta.env.VITE_ASSET_BASE_URL || 'http://localhost:3000/assets',
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
};
