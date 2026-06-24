import Image from "next/image";
import Link from "next/link";
import type { DashboardProduct } from "@/lib/types/dashboard";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

type ProductCardProps = {
  product: DashboardProduct;
};

function MoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.status === "out_of_stock";

  return (
    <Link
      href={SELLER_ROUTES.product(product.id)}
      className="block overflow-hidden rounded-2xl bg-ll-card transition-opacity hover:opacity-95"
    >
      <article>
        <div className="relative aspect-[4/3]">
        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
        <span
          className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide uppercase ${
            isOutOfStock ? "bg-ll-primary text-ll-bg" : "bg-ll-bg/80 text-white"
          }`}
        >
          {isOutOfStock ? "Out of Stock" : "Live"}
        </span>
        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          className="absolute top-3 right-3 rounded-full bg-ll-bg/60 p-1.5 text-white transition-opacity hover:opacity-80"
          aria-label={`Options for ${product.name}`}
        >
          <MoreIcon />
        </button>
        </div>

        <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-medium text-white">{product.name}</h3>
            <p className="mt-0.5 text-sm text-ll-text-muted">{product.subtitle}</p>
          </div>
          <p className="shrink-0 text-lg font-semibold text-ll-primary">${product.price}</p>
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-ll-text-muted">
          <span className="inline-flex items-center gap-1">
            <EyeIcon />
            {product.views}
          </span>
          <span className="inline-flex items-center gap-1">
            <BagIcon />
            {product.orders}
          </span>
          <span className="inline-flex items-center gap-1 text-ll-primary">
            <StarIcon />
            {product.rating.toFixed(1)}
          </span>
        </div>
        </div>
      </article>
    </Link>
  );
}
