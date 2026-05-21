export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://dummyjson.com',
  appName: 'Users Dashboard',
} as const
