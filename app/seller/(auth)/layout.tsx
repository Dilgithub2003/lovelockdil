import { VendorChrome } from "@/components/layout/VendorChrome";

export default function SellerAuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <VendorChrome>{children}</VendorChrome>;
}
