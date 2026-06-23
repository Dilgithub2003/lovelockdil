import Image from "next/image";
import type { AddGiftFormData } from "@/lib/types/product";

type GiftLivePreviewProps = {
  formData: AddGiftFormData;
};

const PREVIEW_FEATURES = [
  "Gift Wrapping Available",
  "Eco-Friendly Material",
] as const;

export function GiftLivePreview({ formData }: GiftLivePreviewProps) {
  const displayTitle = formData.title || "Luxury Silk Robe Set";
  const displayPrice = formData.price
    ? `$${Number(formData.price).toFixed(2)}`
    : "$249.00";
  const displayDescription =
    formData.description ||
    "Indulge in the ultimate comfort with our hand-stitched mulberry silk robe. Featuring a satin finish and an elegant drape designed for the modern romantic.";

  return (
    <section className="rounded-2xl bg-ll-card p-6 md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="relative mx-auto aspect-square w-full max-w-[220px] shrink-0 overflow-hidden rounded-2xl md:mx-0">
          <Image
            src={formData.imagePreview ?? "/gift.png"}
            alt={displayTitle}
            fill
            className="object-cover"
            sizes="220px"
            unoptimized={Boolean(formData.imagePreview)}
          />
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <p className="text-xs font-medium tracking-widest text-ll-primary uppercase">
            Live Preview
          </p>
          <h3 className="text-2xl font-semibold text-white md:text-3xl">
            {displayTitle}
          </h3>
          <p className="text-2xl font-semibold text-ll-primary">{displayPrice}</p>
          <p className="text-sm leading-relaxed text-ll-text-muted line-clamp-3">
            {displayDescription}
          </p>
          <ul className="mt-2 flex flex-col gap-2">
            {PREVIEW_FEATURES.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-xs font-medium tracking-wide text-white uppercase"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ll-primary" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
