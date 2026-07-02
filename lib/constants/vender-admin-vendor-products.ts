import { VENDER_ADMIN_SANCTUARY_USERS_ALL } from "@/lib/constants/vender-admin-vendors";
import type {
  VenderAdminVendorAccount,
  VenderAdminVendorProduct,
  VenderAdminVendorProductCategory,
} from "@/lib/types/vender-admin-vendor-products";

export const VENDER_ADMIN_VENDOR_PRODUCT_TABS: {
  id: VenderAdminVendorProductCategory;
  label: string;
}[] = [
  { id: "gift", label: "Gifts" },
  { id: "experience", label: "Experiences" },
  { id: "voucher", label: "Vouchers" },
];

export const VENDER_ADMIN_VENDOR_PRODUCTS_PAGE_SIZE = 3;

const STOREFRONT_NAMES: Record<string, string> = {
  "usr-002": "Bloom & Bond Floral",
  "usr-004": "Sanctuary Gifts LLC",
  "usr-006": "Gilded Hearth Co.",
  "usr-008": "Velvet Vault Boutique",
};

const GIFT_SEEDS = [
  {
    name: "Eternal Rose Box",
    categoryLabel: "Category: Floral / Preserved",
    image: "/gift.png",
    status: "visible" as const,
    createdAt: "2023-11-24",
  },
  {
    name: "Silk Gift Wrap Bundle",
    categoryLabel: "Category: Packaging",
    image: "/gift.png",
    status: "hidden" as const,
    createdAt: "2023-11-20",
  },
  {
    name: "Artisan Candle Trio",
    categoryLabel: "Category: Home Fragrance",
    image: "/gift.png",
    status: "visible" as const,
    createdAt: "2023-11-18",
  },
];

const EXPERIENCE_SEEDS = [
  {
    name: "Private Garden Soirée",
    categoryLabel: "Category: Outdoor / Curated",
    image: "/experiece.png",
    status: "visible" as const,
    createdAt: "2023-11-22",
  },
  {
    name: "Sunset Rooftop Dinner",
    categoryLabel: "Category: Dining / Premium",
    image: "/experiece.png",
    status: "visible" as const,
    createdAt: "2023-11-15",
  },
  {
    name: "Sanctuary Spa Retreat",
    categoryLabel: "Category: Wellness",
    image: "/experiece.png",
    status: "hidden" as const,
    createdAt: "2023-11-10",
  },
];

const VOUCHER_SEEDS = [
  {
    name: "Sanctuary Gift Voucher",
    categoryLabel: "Category: Flexible Redemption",
    image: "/voucher.png",
    status: "visible" as const,
    createdAt: "2023-11-21",
  },
  {
    name: "Essence of Sanctuary",
    categoryLabel: "Category: Fragrance",
    image: "/voucher.png",
    status: "visible" as const,
    createdAt: "2023-11-12",
  },
  {
    name: "Platinum Credit Pass",
    categoryLabel: "Category: High Value",
    image: "/voucher.png",
    status: "hidden" as const,
    createdAt: "2023-11-05",
  },
];

function expandProducts(
  vendorId: string,
  category: VenderAdminVendorProductCategory,
  seeds: typeof GIFT_SEEDS,
  total: number,
): VenderAdminVendorProduct[] {
  const products: VenderAdminVendorProduct[] = [];

  for (let index = 0; index < total; index += 1) {
    const seed = seeds[index % seeds.length];
    const suffix = index >= seeds.length ? ` ${index + 1}` : "";

    products.push({
      id: `${vendorId}-${category}-${index + 1}`,
      vendorId,
      name: `${seed.name}${suffix}`,
      categoryLabel: seed.categoryLabel,
      category,
      status: seed.status,
      createdAt: seed.createdAt,
      image: seed.image,
    });
  }

  return products;
}

const VENDOR_PRODUCT_COUNTS: Record<VenderAdminVendorProductCategory, number> = {
  gift: 42,
  experience: 18,
  voucher: 24,
};

export function getVenderAdminVendorAccount(vendorId: string): VenderAdminVendorAccount | null {
  const vendor = VENDER_ADMIN_SANCTUARY_USERS_ALL.find(
    (user) => user.id === vendorId && user.role === "vendor",
  );

  if (!vendor) {
    return null;
  }

  return {
    id: vendor.id,
    storefrontName: STOREFRONT_NAMES[vendor.id] ?? vendor.name,
    email: vendor.email,
    initials: vendor.initials,
    joinedAt: vendor.registeredAt,
    accountStatus: vendor.status === "inactive" ? "inactive" : "active",
    isVisible: vendor.status !== "inactive",
  };
}

export function getVenderAdminVendorProducts(
  vendorId: string,
  category: VenderAdminVendorProductCategory,
): VenderAdminVendorProduct[] {
  const account = getVenderAdminVendorAccount(vendorId);
  if (!account) {
    return [];
  }

  const total = VENDOR_PRODUCT_COUNTS[category];

  switch (category) {
    case "gift":
      return expandProducts(vendorId, category, GIFT_SEEDS, total);
    case "experience":
      return expandProducts(vendorId, category, EXPERIENCE_SEEDS, total);
    case "voucher":
      return expandProducts(vendorId, category, VOUCHER_SEEDS, total);
    default:
      return [];
  }
}

export function getVenderAdminVendorProductById(
  vendorId: string,
  productId: string,
): VenderAdminVendorProduct | null {
  const categories: VenderAdminVendorProductCategory[] = ["gift", "experience", "voucher"];

  for (const category of categories) {
    const product = getVenderAdminVendorProducts(vendorId, category).find(
      (item) => item.id === productId,
    );
    if (product) {
      return product;
    }
  }

  return null;
}
