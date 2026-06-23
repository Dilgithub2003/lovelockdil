"use client";

import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Select } from "@/components/ui/Select";
import { BUSINESS_CATEGORIES } from "@/lib/constants/vendor";
import type { VendorProfileData } from "@/lib/types/profile";

type ProfileFormProps = {
  formData: VendorProfileData;
  readOnly?: boolean;
  showPassword?: boolean;
  onChange: (field: keyof VendorProfileData, value: string) => void;
};

export function ProfileForm({
  formData,
  readOnly = false,
  showPassword = false,
  onChange,
}: ProfileFormProps) {
  return (
    <div className="flex w-full flex-col gap-6">
      <FormField label="Full Name" htmlFor="profile-fullName">
        <Input
          id="profile-fullName"
          name="fullName"
          type="text"
          placeholder="Alexander Wright"
          autoComplete="name"
          required
          value={formData.fullName}
          onChange={(event) => onChange("fullName", event.target.value)}
          readOnly={readOnly}
        />
      </FormField>

      <FormField label="Business Email" htmlFor="profile-businessEmail">
        <Input
          id="profile-businessEmail"
          name="businessEmail"
          type="email"
          placeholder="alexander@brand.com"
          autoComplete="email"
          required
          value={formData.businessEmail}
          onChange={(event) => onChange("businessEmail", event.target.value)}
          readOnly={readOnly}
        />
      </FormField>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FormField label="Store/Brand Name" htmlFor="profile-storeBrandName">
          <Input
            id="profile-storeBrandName"
            name="storeBrandName"
            type="text"
            placeholder="Elysian Jewels"
            required
            value={formData.storeBrandName}
            onChange={(event) => onChange("storeBrandName", event.target.value)}
            readOnly={readOnly}
          />
        </FormField>

        <FormField label="Business Category" htmlFor="profile-businessCategory">
          <Select
            id="profile-businessCategory"
            name="businessCategory"
            required
            value={formData.businessCategory}
            onChange={(event) => onChange("businessCategory", event.target.value)}
            disabled={readOnly}
          >
            {BUSINESS_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Tax ID / Registration Number" htmlFor="profile-taxId">
        <Input
          id="profile-taxId"
          name="taxId"
          type="text"
          placeholder="XX-XXXXXXX"
          required
          value={formData.taxId}
          onChange={(event) => onChange("taxId", event.target.value)}
          readOnly={readOnly}
        />
      </FormField>

      {showPassword ? (
        <FormField label="Password" htmlFor="profile-password">
          <PasswordInput
            id="profile-password"
            name="password"
            placeholder="Enter new password"
            autoComplete="new-password"
            minLength={8}
            value={formData.password === "••••••••••" ? "" : formData.password}
            onChange={(event) => onChange("password", event.target.value)}
            readOnly={readOnly}
          />
        </FormField>
      ) : null}
    </div>
  );
}
