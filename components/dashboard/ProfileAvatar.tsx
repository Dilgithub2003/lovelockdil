"use client";

import Image from "next/image";
import { useRef } from "react";

type ProfileAvatarProps = {
  name: string;
  initials: string;
  imageSrc: string | null;
  readOnly?: boolean;
  onImageSelect: (previewUrl: string | null) => void;
};

function CameraIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

export function ProfileAvatar({
  name,
  initials,
  imageSrc,
  readOnly = false,
  onImageSelect,
}: ProfileAvatarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      onImageSelect(null);
      return;
    }
    onImageSelect(URL.createObjectURL(file));
  }

  return (
    <div className="relative mx-auto h-32 w-32 shrink-0 md:mx-0">
      <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-ll-primary/40 bg-ll-card-elevated">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={name}
            fill
            className="object-cover"
            sizes="128px"
            unoptimized={imageSrc.startsWith("blob:")}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl font-semibold text-ll-primary">
            {initials}
          </div>
        )}
      </div>

      {!readOnly ? (
        <>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute right-1 bottom-1 flex h-9 w-9 items-center justify-center rounded-full bg-ll-primary text-ll-bg transition-opacity hover:opacity-90"
            aria-label="Upload profile picture"
          >
            <CameraIcon />
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            className="hidden"
            onChange={handleFileChange}
          />
        </>
      ) : null}
    </div>
  );
}
