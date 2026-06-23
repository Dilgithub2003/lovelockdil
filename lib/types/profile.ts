import type { BusinessCategory } from "@/lib/constants/vendor";

export type VendorProfileData = {
  fullName: string;
  businessEmail: string;
  storeBrandName: string;
  businessCategory: BusinessCategory;
  taxId: string;
  password: string;
  profileImage: string | null;
  role: string;
  initials: string;
};
