"use client";

import Image from "next/image";
import { useRef, useState } from "react";

function CloudUploadIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 13v8M8 17l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type GiftVisualAssetsProps = {
  onImageSelect: (previewUrl: string | null) => void;
  readOnly?: boolean;
  imageSrc?: string | null;
};

export function GiftVisualAssets({
  onImageSelect,
  readOnly = false,
  imageSrc,
}: GiftVisualAssetsProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      onImageSelect(null);
      return;
    }
    onImageSelect(URL.createObjectURL(file));
    setFileName(file.name);
  }

  if (readOnly && imageSrc) {
    return (
      <section className="flex h-full flex-col rounded-2xl bg-ll-card p-6 md:p-8">
        <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-xl border border-white/10">
          <Image src={imageSrc} alt="Product visual" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" unoptimized={imageSrc.startsWith("blob:")} />
        </div>
      </section>
    );
  }

  return (
    <section className="flex h-full flex-col rounded-2xl bg-ll-card p-6 md:p-8">
      <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-ll-input/40 px-6 py-10 text-center">
        <span className="text-ll-nav-muted">
          <CloudUploadIcon />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-white">Visual Assets</h2>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-ll-text-muted">
          Drag and drop high-resolution product photography here (PNG, JPG up to
          10MB)
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-6 rounded-full bg-ll-card-elevated px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          {fileName ?? "Browse Files"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </section>
  );
}
