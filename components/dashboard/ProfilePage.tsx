"use client";

import { FormEvent, useState } from "react";
import { ProfileAvatar } from "@/components/dashboard/ProfileAvatar";
import { ProfileForm } from "@/components/dashboard/ProfileForm";
import { Button } from "@/components/ui/Button";
import { VENDOR_PROFILE } from "@/lib/constants/profile";
import type { VendorProfileData } from "@/lib/types/profile";

function EditIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 20h9" strokeLinecap="round" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<VendorProfileData>(VENDOR_PROFILE);
  const [savedData, setSavedData] = useState<VendorProfileData>(VENDOR_PROFILE);

  const readOnly = !isEditing;
  const initials = getInitials(formData.fullName);

  function handleChange(field: keyof VendorProfileData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleImageSelect(previewUrl: string | null) {
    setFormData((current) => ({ ...current, profileImage: previewUrl }));
  }

  function handleCancelEdit() {
    setFormData(savedData);
    setIsEditing(false);
  }

  function handleToggleEdit() {
    if (isEditing) {
      handleCancelEdit();
      return;
    }
    setIsEditing(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isEditing) return;

    const nextData = {
      ...formData,
      initials: getInitials(formData.fullName),
      password: formData.password || savedData.password,
    };

    console.log("Profile saved:", nextData);
    setSavedData(nextData);
    setFormData(nextData);
    setIsEditing(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
          <ProfileAvatar
            name={formData.fullName}
            initials={initials}
            imageSrc={formData.profileImage}
            readOnly={readOnly}
            onImageSelect={handleImageSelect}
          />
          <div className="text-center md:text-left">
            <p className="text-xs font-medium tracking-widest text-ll-primary uppercase">
              Seller Profile
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
              {formData.fullName}
            </h1>
            <p className="mt-1 text-sm text-ll-text-muted">
              {isEditing ? "Edit your account details below" : formData.role}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleEdit}
          className={`inline-flex items-center gap-2 self-center rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 md:self-start ${
            isEditing
              ? "bg-ll-card-elevated text-white"
              : "bg-ll-primary text-ll-bg"
          }`}
        >
          <EditIcon />
          {isEditing ? "Cancel Edit" : "Edit Profile"}
        </button>
      </div>

      <section className="rounded-2xl bg-ll-card p-6 md:p-8">
        <ProfileForm
          formData={formData}
          readOnly={readOnly}
          showPassword={isEditing}
          onChange={handleChange}
        />
      </section>

      {isEditing ? (
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={handleCancelEdit}>
            Cancel
          </Button>
          <Button type="submit" className="normal-case tracking-normal">
            Save Changes
          </Button>
        </div>
      ) : null}
    </form>
  );
}
