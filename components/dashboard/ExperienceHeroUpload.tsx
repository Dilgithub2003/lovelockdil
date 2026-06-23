"use client";

import Image from "next/image";
import { useRef, useState } from "react";

function CameraIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

type ExperienceHeroUploadProps = {
  readOnly?: boolean;
  imageSrc?: string;
};

export function ExperienceHeroUpload({
  readOnly = false,
  imageSrc = "/experiece.png",
}: ExperienceHeroUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setFileName(file?.name ?? null);
  }

  if (readOnly) {
    return (
      <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white/10">
        <Image
          src={imageSrc}
          alt="Experience hero"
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
      className="relative flex w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-white/20 px-6 py-16 text-center"
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        className="object-cover opacity-30"
        sizes="(max-width: 768px) 100vw, 400px"
        aria-hidden
      />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="text-ll-primary">
          <CameraIcon />
        </span>
        <p className="text-sm font-medium text-white">
          {fileName ?? "Hero Imagery"}
        </p>
        <p className="text-xs tracking-wide text-ll-text-muted uppercase">
          High-res cinematic shots work best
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
