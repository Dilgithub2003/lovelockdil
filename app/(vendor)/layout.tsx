import { VendorChrome } from "@/components/layout/VendorChrome";

export default function VendorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <VendorChrome>{children}</VendorChrome>;
}
