export type VenderAdminVendorProductCategory = "gift" | "experience" | "voucher";

export type VenderAdminVendorProductStatus = "visible" | "hidden";

export type VenderAdminVendorProduct = {
  id: string;
  vendorId: string;
  name: string;
  categoryLabel: string;
  category: VenderAdminVendorProductCategory;
  status: VenderAdminVendorProductStatus;
  createdAt: string;
  image: string;
};

export type VenderAdminVendorAccount = {
  id: string;
  storefrontName: string;
  email: string;
  initials: string;
  joinedAt: string;
  accountStatus: "active" | "inactive";
  isVisible: boolean;
};
