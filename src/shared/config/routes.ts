export const ROUTES = {
  home: '/',
  users: '/',
  userDetails: (id: number | string) => `/users/${id}`,
  userDetailsPattern: '/users/:id',
  notFound: '*',
} as const
