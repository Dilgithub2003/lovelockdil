"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Select } from "@/components/ui/Select";
import { BUSINESS_CATEGORIES } from "@/lib/constants/vendor";
import type { VendorRegistrationFormData } from "@/lib/types/vendor";

const initialFormData: VendorRegistrationFormData = {
  fullName: "",
  businessEmail: "",
  storeBrandName: "",
  businessCategory: "Dating Experiences",
  taxId: "",
  password: "",
};

export function VendorRegistrationForm() {
  const [formData, setFormData] =
    useState<VendorRegistrationFormData>(initialFormData);

  function handleChange(
    field: keyof VendorRegistrationFormData,
    value: string,
  ) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to vendor registration API
    console.log("Vendor registration submitted:", formData);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <FormField label="Full Name" htmlFor="fullName">
        <Input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Alexander Wright"
          autoComplete="name"
          required
          value={formData.fullName}
          onChange={(event) => handleChange("fullName", event.target.value)}
        />
      </FormField>

      <FormField label="Business Email" htmlFor="businessEmail">
        <Input
          id="businessEmail"
          name="businessEmail"
          type="email"
          placeholder="alexander@brand.com"
          autoComplete="email"
          required
          value={formData.businessEmail}
          onChange={(event) =>
            handleChange("businessEmail", event.target.value)
          }
        />
      </FormField>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FormField label="Store/Brand Name" htmlFor="storeBrandName">
          <Input
            id="storeBrandName"
            name="storeBrandName"
            type="text"
            placeholder="Elysian Jewels"
            required
            value={formData.storeBrandName}
            onChange={(event) =>
              handleChange("storeBrandName", event.target.value)
            }
          />
        </FormField>

        <FormField label="Business Category" htmlFor="businessCategory">
          <Select
            id="businessCategory"
            name="businessCategory"
            required
            value={formData.businessCategory}
            onChange={(event) =>
              handleChange("businessCategory", event.target.value)
            }
          >
            {BUSINESS_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Tax ID / Registration Number" htmlFor="taxId">
        <Input
          id="taxId"
          name="taxId"
          type="text"
          placeholder="XX-XXXXXXX"
          required
          value={formData.taxId}
          onChange={(event) => handleChange("taxId", event.target.value)}
        />
      </FormField>

      <FormField label="Password" htmlFor="password">
        <PasswordInput
          id="password"
          name="password"
          placeholder="••••••••••"
          autoComplete="new-password"
          minLength={8}
          required
          value={formData.password}
          onChange={(event) => handleChange("password", event.target.value)}
        />
      </FormField>

      <div className="mt-2 flex flex-col items-center gap-4">
        <Button type="submit" fullWidth>
          Submit Application
        </Button>

        <p className="max-w-lg text-center text-xs leading-relaxed text-ll-text-muted">
          By applying, you agree to our{" "}
          <Link
            href="/vendor/agreement"
            className="text-ll-label underline underline-offset-2 transition-opacity hover:opacity-80"
          >
            Vendor Agreement
          </Link>{" "}
          and acknowledge the exclusivity of our platform.
        </p>
      </div>
    </form>
  );
}
