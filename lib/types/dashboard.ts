export type ProductCategory = "gift" | "experiences" | "vouchers";

export type ProductStatus = "live" | "out_of_stock";

export type DashboardProduct = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  status: ProductStatus;
  views: string;
  orders: number;
  rating: number;
  category: ProductCategory;
};

export type DashboardActivity = {
  id: string;
  type: "order" | "review";
  title: string;
  meta: string;
  value?: string;
};
