import Link from "next/link";
import { primaryButtonClassName } from "@/components/ui/Button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-white">
        Love Lock
      </h1>
      <Link href="/register" className={primaryButtonClassName}>
        Vendor Registration
      </Link>
    </main>
  );
}
