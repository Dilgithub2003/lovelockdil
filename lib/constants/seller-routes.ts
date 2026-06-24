export const SELLER_ROUTES = {
  home: "/seller",
  login: "/seller/login",
  register: "/seller/register",
  forgotPassword: "/seller/forgot-password",
  resetPassword: "/seller/reset-password",
  sales: "/seller/sales",
  transactions: "/seller/transactions",
  withdraw: "/seller/transactions/withdraw",
  productsNew: "/seller/products/new",
  profile: "/seller/profile",
  product: (id: string) => `/seller/products/${id}`,
  sale: (id: string) => `/seller/sales/${id}`,
} as const;
