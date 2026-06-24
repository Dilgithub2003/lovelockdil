import Link from "next/link";
import { VendorAccountHeader } from "@/components/super-admin/vendors/VendorAccountHeader";
import { VendorProductsPanel } from "@/components/super-admin/vendors/VendorProductsPanel";
import { getSuperAdminVendorProducts } from "@/lib/constants/super-admin-vendor-products";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";
import type { SuperAdminVendorAccount } from "@/lib/types/super-admin-vendor-products";

type VendorAccountDetailProps = {
  vendor: SuperAdminVendorAccount;
};

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VendorAccountDetail({ vendor }: VendorAccountDetailProps) {
  const productsByCategory = {
    gift: getSuperAdminVendorProducts(vendor.id, "gift"),
    experience: getSuperAdminVendorProducts(vendor.id, "experience"),
    voucher: getSuperAdminVendorProducts(vendor.id, "voucher"),
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Link
          href={SUPER_ADMIN_ROUTES.vendors}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          <BackIcon />
          Vendor Account
        </Link>

        <nav className="text-sm text-ll-text-muted" aria-label="Breadcrumb">
          <Link href={SUPER_ADMIN_ROUTES.vendors} className="transition-colors hover:text-white">
            Vendors
          </Link>
          <span className="mx-2">›</span>
          <span className="text-ll-primary">{vendor.storefrontName}</span>
        </nav>
      </div>

      <VendorAccountHeader vendor={vendor} />
      <VendorProductsPanel vendorId={vendor.id} productsByCategory={productsByCategory} />
    </div>
  );
}
