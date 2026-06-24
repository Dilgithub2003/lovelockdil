import Link from "next/link";
import { primaryButtonClassName } from "@/components/ui/Button";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Love Lock
      </h1>
      <Link href={SELLER_ROUTES.register} className={primaryButtonClassName}>
        Vendor Registration
      </Link>
    </main>
  );
}
