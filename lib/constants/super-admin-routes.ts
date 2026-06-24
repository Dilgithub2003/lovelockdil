export const SUPER_ADMIN_ROUTES = {
  home: "/super-admin",
  login: "/super-admin/login",
  users: "/super-admin/users",
  usersNew: "/super-admin/users/new",
  transactions: "/super-admin/transactions",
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
