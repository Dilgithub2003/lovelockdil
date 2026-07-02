import Link from "next/link";
import { VenderAdminVendorAccountHeader } from "@/components/vender-admin/vendors/VenderAdminVendorAccountHeader";
import { VenderAdminVendorProductsPanel } from "@/components/vender-admin/vendors/VenderAdminVendorProductsPanel";
import { getVenderAdminVendorProducts } from "@/lib/constants/vender-admin-vendor-products";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";
import type { VenderAdminVendorAccount } from "@/lib/types/vender-admin-vendor-products";

type VenderAdminVendorAccountDetailProps = {
  vendor: VenderAdminVendorAccount;
};

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VenderAdminVendorAccountDetail({ vendor }: VenderAdminVendorAccountDetailProps) {
  const productsByCategory = {
    gift: getVenderAdminVendorProducts(vendor.id, "gift"),
    experience: getVenderAdminVendorProducts(vendor.id, "experience"),
    voucher: getVenderAdminVendorProducts(vendor.id, "voucher"),
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Link
          href={VENDER_ADMIN_ROUTES.vendors}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          <BackIcon />
          Vendor Account
        </Link>

        <nav className="text-sm text-ll-text-muted" aria-label="Breadcrumb">
          <Link href={VENDER_ADMIN_ROUTES.vendors} className="transition-colors hover:text-white">
            Vendors
          </Link>
          <span className="mx-2">›</span>
          <span className="text-ll-primary">{vendor.storefrontName}</span>
        </nav>
      </div>

      <VenderAdminVendorAccountHeader vendor={vendor} />
      <VenderAdminVendorProductsPanel vendorId={vendor.id} productsByCategory={productsByCategory} />
    </div>
  );
}
