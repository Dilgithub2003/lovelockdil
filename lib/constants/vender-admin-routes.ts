export const VENDER_ADMIN_ROUTES = {
  home: "/vender-admin",
  login: "/vender-admin/login",
  users: "/vender-admin/users",
  usersNew: "/vender-admin/users/new",
  transactions: "/vender-admin/transactions",
  vendors: "/vender-admin/vendors",
  posts: "/vender-admin/posts",
  products: "/vender-admin/products",
  orders: "/vender-admin/orders",
  settings: "/vender-admin/settings",
} as const;

export function venderAdminVendorRoute(id: string) {
  return `${VENDER_ADMIN_ROUTES.vendors}/${id}`;
}

export function venderAdminVendorProductsRoute(vendorId: string) {
  return `${VENDER_ADMIN_ROUTES.vendors}/${vendorId}/products`;
}

export function venderAdminVendorProductRoute(vendorId: string, productId: string) {
  return `${VENDER_ADMIN_ROUTES.vendors}/${vendorId}/products/${productId}`;
}
