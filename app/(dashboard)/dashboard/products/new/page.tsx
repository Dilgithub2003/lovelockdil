import type { Metadata } from "next";
import { AddProductForm } from "@/components/dashboard/AddProductForm";

export const metadata: Metadata = {
  title: "Add Product",
  description: "Create a new Love Lock sanctuary offering.",
};

export default function AddProductPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
      <AddProductForm />
    </div>
  );
}
