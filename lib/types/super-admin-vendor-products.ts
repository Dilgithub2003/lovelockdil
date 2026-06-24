export type SuperAdminVendorProductCategory = "gift" | "experience" | "voucher";

export type SuperAdminVendorProductStatus = "visible" | "hidden";

export type SuperAdminVendorProduct = {
  id: string;
  vendorId: string;
  name: string;
  categoryLabel: string;
  category: SuperAdminVendorProductCategory;
  status: SuperAdminVendorProductStatus;
  createdAt: string;
  image: string;
};

export type SuperAdminVendorAccount = {
  id: string;
  storefrontName: string;
  email: string;
  initials: string;
  joinedAt: string;
  accountStatus: "active" | "inactive";
  isVisible: boolean;
};
