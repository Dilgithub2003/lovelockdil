export const SUPER_ADMIN_ROUTES = {
  home: "/super-admin",
  login: "/super-admin/login",
  users: "/super-admin/users",
  usersNew: "/super-admin/users/new",
  transactions: "/super-admin/transactions",
  orders: "/super-admin/orders",
  products: "/super-admin/products",
  social: "/super-admin/social",
  vendors: "/super-admin/vendors",
  settings: "/super-admin/settings",
} as const;

export function superAdminUserRoute(id: string) {
  return `${SUPER_ADMIN_ROUTES.users}/${id}`;
}

export function superAdminVendorRoute(id: string) {
  return `${SUPER_ADMIN_ROUTES.vendors}/${id}`;
}

export function superAdminVendorProductsRoute(vendorId: string) {
  return `${SUPER_ADMIN_ROUTES.vendors}/${vendorId}/products`;
}

export function superAdminVendorProductRoute(vendorId: string, productId: string) {
  return `${SUPER_ADMIN_ROUTES.vendors}/${vendorId}/products/${productId}`;
}

export function superAdminOrderRoute(id: string) {
  return `${SUPER_ADMIN_ROUTES.orders}/${id}`;
}

export function superAdminSocialPostRoute(id: string) {
  return `${SUPER_ADMIN_ROUTES.social}/${id}`;
}
