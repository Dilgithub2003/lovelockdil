import type { BusinessCategory } from "@/lib/constants/vendor";

export type VendorRegistrationFormData = {
  fullName: string;
  businessEmail: string;
  storeBrandName: string;
  businessCategory: BusinessCategory;
  taxId: string;
  password: string;
};

export type VendorLoginFormData = {
  email: string;
  password: string;
};
