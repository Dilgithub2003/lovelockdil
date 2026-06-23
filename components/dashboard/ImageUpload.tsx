"use client";

import Image from "next/image";
import { useRef, useState } from "react";

function UploadIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="17 8 12 3 7 8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" x2="12" y1="3" y2="15" strokeLinecap="round" />
    </svg>
  );
}

type ImageUploadProps = {
  readOnly?: boolean;
  imageSrc?: string;
};

export function ImageUpload({ readOnly = false, imageSrc }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setFileName(file?.name ?? null);
  }

  if (readOnly && imageSrc) {
    return (
      <div className="relative min-h-[180px] overflow-hidden rounded-xl border border-white/10">
        <Image
          src={imageSrc}
          alt="Voucher visual"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      className="flex w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/20 bg-ll-input/50 px-6 py-12 text-center transition-colors hover:border-ll-primary/40 hover:bg-ll-input"
    >
      <span className="text-ll-nav-muted">
        <UploadIcon />
      </span>
      <div>
        <p className="text-sm font-medium text-white">
          {fileName ?? "Drop image here"}
        </p>
        <p className="mt-1 text-xs tracking-wide text-ll-text-muted uppercase">
          16:9 aspect recommended
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </button>
  );
}
